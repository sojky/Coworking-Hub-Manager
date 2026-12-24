import { Component, inject, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Space } from '../../../models/spaces';
import { Rezervacija } from '../../../models/reservation';
import { User } from '../../../models/user';
import { Review } from '../../../models/review';
import { SpaceService } from '../../../services/space-service';
import { AuthService } from '../../../services/auth.service';
import { UserService } from '../../../services/user-service';
import { ReviewService, ReviewStatus } from '../../../services/review-service';
import { ReservationService } from '../../../services/reservation-service';
import { TrustUrlPipe } from './trust-url.pipe';
import { SpaceCalendarComponent } from '../space-calendar-component/space-calendar-component';

@Component({
  selector: 'app-space-details-component',
  standalone: true,
  imports: [CommonModule, FormsModule, SpaceCalendarComponent, TrustUrlPipe, DatePipe],
  templateUrl: './space-details-component.html',
  styleUrl: './space-details-component.css',
})
export class SpaceDetailsComponent implements OnInit {
  actRoute     = inject(ActivatedRoute);
  spaceService = inject(SpaceService);
  authService  = inject(AuthService);
  userService  = inject(UserService);
  reviewService = inject(ReviewService);
  reservationService= inject(ReservationService)

  space: Space = new Space();
  reservations: Rezervacija[] = [];
  reviews: Review[] = [];
  reviewStatus: ReviewStatus = { confirmedCount: 0, reviewCount: 0, canReview: false };
  member: User | null = null;
  managers: User[] = [];

  activeImage = '';
  lightboxOpen = false;

  newReviewType: 'like' | 'dislike' = 'like';
  newComment = '';
  reviewError = '';
  reviewSuccess = '';

  selectedType: 'openSpace' | 'office' | 'conferenceRoom' | null = null;
  
  isBanned = false;
  penaltyCount = 0;
  penaltyLimit = 0;
  banMessage = '';

  get thumbnails(): string[] { return this.space.images?.slice(0, 5) ?? []; }
  get hasImages(): boolean   { return (this.space.images?.length ?? 0) > 0; }

  ngOnInit(): void {
    this.member = this.authService.getCurrentUser();
    const id = this.actRoute.snapshot.paramMap.get('_id')
            ?? this.actRoute.snapshot.paramMap.get('id');

    const saved = sessionStorage.getItem('selectedSpaceType');
    this.selectedType = (saved as any) ?? null;

    this.spaceService.getSpace(id!).subscribe(data => {
      this.space = data;
      this.activeImage = this.loadImageFromCookie(data._id) ?? data.images?.[0] ?? '';
      
      this.userService.getAllUsers().subscribe((users: User[]) => {
        this.managers = users.filter((u: any) => 
          u.role === 'manager' && u.company?.name === data.companyName
        );
      });
      
      if (this.member) {
        this.reservationService.isMemberBanned(this.member._id, data._id).subscribe(
          status => {
            this.isBanned = status.isBanned;
            this.penaltyCount = status.penaltyCount;
            this.penaltyLimit = status.penaltyLimit;
            if (this.isBanned) {
              this.banMessage = `Dostigli ste maksimalan broj penala (${this.penaltyCount}/${this.penaltyLimit}). Ne možete rezervisati ovaj prostor.`;
            }
          },
          err => console.error('Greška pri proveravanju bana:', err)
        );
      }
    });

    this.reservationService.getSpaceReservations(id!).subscribe(data => {
      this.reservations = data;
    });

    this.reviewService.getSpaceReviews(id!).subscribe(data => {
      this.reviews = data;
    });

    if (this.member) {
      this.reviewService.getMemberReviewStatus(this.member._id, id!).subscribe(status => {
        this.reviewStatus = status;
      });
    }
  }

  selectImage(img: string): void {
    this.activeImage = img;
    this.saveImageToCookie(this.space._id, img);
  }

  openLightbox(): void  { this.lightboxOpen = true;  document.body.style.overflow = 'hidden'; }
  closeLightbox(): void { this.lightboxOpen = false; document.body.style.overflow = ''; }

    Url(name: string): string { return `http://localhost:4000/uploads/${name}`; }
    getImageUrl(name: string): string {
      return `/${name}`;
    } 

  private cookieKey(id: string): string { return `space_img_${id}`; }

  private saveImageToCookie(id: string, img: string): void {
    const exp = new Date(); exp.setFullYear(exp.getFullYear() + 1);
    document.cookie = `${this.cookieKey(id)}=${encodeURIComponent(img)}; expires=${exp.toUTCString()}; path=/; SameSite=Lax`;
  }

  private loadImageFromCookie(id: string): string | null {
    for (const c of document.cookie.split(';')) {
      const [k, v] = c.trim().split('=');
      if (k === this.cookieKey(id)) return decodeURIComponent(v);
    }
    return null;
  }

  get canReview(): boolean { return this.reviewStatus.canReview; }

  submitReview(): void {
    if (!this.canReview || !this.member) return;
    this.reviewError = '';

    this.reviewService.addReview({
      memberId:       this.member._id,
      memberUsername: this.member.username,
      spaceId:        this.space._id,
      type:           this.newReviewType,
      comment:        this.newComment.trim()
    }).subscribe({
      next: (review) => {
        if (review.type === 'like')    this.space.likes++;
        else                           this.space.dislikes++;

        if (review.comment) {
          this.reviews = [review, ...this.reviews].slice(0, 10);
        }

        this.reviewStatus = {
          ...this.reviewStatus,
          reviewCount: this.reviewStatus.reviewCount + 1,
          canReview: this.reviewStatus.reviewCount + 1 < this.reviewStatus.confirmedCount
        };

        this.newComment = '';
        this.reviewSuccess = review.type === 'like'
          ? '👍 Lajk je zabeležen!'
          : '👎 Dislajk je zabeležen!';
      },
      error: e => this.reviewError = e.error?.error ?? 'Greška pri slanju recenzije.'
    });
  }

  isMyReview(review: Review): boolean {
    return review.memberId === this.member?._id;
  }

  formatDate(d: string): string {
    if (!d) return '';
    return new Date(d).toISOString()
  }

  getManagerProfileImage(manager: User): string {
    if (!manager.profileImage || manager.profileImage === 'default.png') {
      return 'http://localhost:4000/uploads/default.png';
    }
    return `http://localhost:4000/uploads/${manager.profileImage}`;
  }
}