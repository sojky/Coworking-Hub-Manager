import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Space } from '../../../models/spaces';
import { User } from '../../../models/user';
import { SpaceService } from '../../../services/space-service';
import { UserService } from '../../../services/user-service';
import { Location } from '@angular/common';

@Component({
  selector: 'app-details-component',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './details-component.html',
  styleUrl: './details-component.css',
})
export class DetailsComponent implements OnInit {
  actRoute    = inject(ActivatedRoute);
  spaceServis = inject(SpaceService);
  userServis  = inject(UserService);

  location = inject(Location);  

  space: Space = new Space();
  managers: User[] = [];
  activeImage  = '';
  lightboxOpen = false;

  getManagerProfileImage(manager: User): string {
  if (!manager.profileImage || manager.profileImage === 'default.png') {
    return 'http://localhost:4000/uploads/default.png';
  }
  return `http://localhost:4000/uploads/${manager.profileImage}`;
}

  get thumbnails(): string[] {
    return this.space.images.slice(0, 5);
  }

  get hasImages(): boolean {
    return this.space.images && this.space.images.length > 0;
  }

  ngOnInit(): void {
    const id = this.actRoute.snapshot.paramMap.get('_id')!;

    this.spaceServis.getSpace(id).subscribe(data => {
      this.space = data;

      if (this.hasImages) {
        const saved = this.loadFromCookie(data._id);
        this.activeImage = (saved && data.images.includes(saved))
          ? saved
          : data.images[0];
      }

      this.userServis.getAllUsers().subscribe((users: User[]) => {
        this.managers = users.filter(
          (u: any) => u.role === 'manager' &&
          u.company?.name === data.companyName
        );
      });
    });
  }

  selectImage(img: string): void {
    this.activeImage = img;
    this.saveToCookie(this.space._id, img);
  }

  openLightbox(): void {
    this.lightboxOpen = true;
    document.body.style.overflow = 'hidden';
  }

  closeLightbox(): void {
    this.lightboxOpen = false;
    document.body.style.overflow = '';
  }

  getImageUrl(name: string): string {
    return `/${name}`;
  }

  private cookieKey(spaceId: string): string {
    return `space_img_${spaceId}`;
  }

  private saveToCookie(spaceId: string, imageName: string): void {
    const expires = new Date();
    expires.setFullYear(expires.getFullYear() + 1);
    document.cookie = `${this.cookieKey(spaceId)}=${encodeURIComponent(imageName)}; expires=${expires.toUTCString()}; path=/; SameSite=Lax`;
  }

  private loadFromCookie(spaceId: string): string | null {
    const key = this.cookieKey(spaceId);
    for (const c of document.cookie.split(';')) {
      const [k, v] = c.trim().split('=');
      if (k === key) return decodeURIComponent(v);
    }
    return null;
  }

  goBack(): void {
  this.location.back();
  }
}