import { Component, inject, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Rezervacija } from '../../../models/reservation';
import { Space } from '../../../models/spaces';
import { User } from '../../../models/user';
import { ReservationService } from '../../../services/reservation-service';
import { SpaceService } from '../../../services/space-service';
import { AuthService } from '../../../services/auth.service';
import { UserService } from '../../../services/user-service';

type SortField = 'spaceName' | 'city' | 'from' | 'to' | 'status';
type SortDir = 'asc' | 'desc';

@Component({
  selector: 'app-profile-component',
  standalone: true,
  imports: [CommonModule, FormsModule, DatePipe],
  templateUrl: './profile-component.html',
  styleUrl: './profile-component.css',
})
export class ProfileComponent implements OnInit {
  member: User = new User();
  editMode = false;
  editData: Partial<User> = {};
  selectedFile: File | null = null;
  previewUrl: string = '';

  rezervacije: Rezervacija[] = [];
  prostori: Space[] = [];

  sortField: SortField = 'from';
  sortDir: SortDir = 'asc';

  reservationService = inject(ReservationService);
  spaceService = inject(SpaceService);
  authService = inject(AuthService);
  userService = inject(UserService)

  ngOnInit(): void {
    this.member = this.authService.getCurrentUser()!;
    this.previewUrl = this.getProfileImageUrl(this.member.profileImage);

    this.reservationService.getMemberResevations(this.member._id).subscribe(data => {
      this.rezervacije = data;
    });
    this.spaceService.getAllSpaces().subscribe(data => {
      this.prostori = data;
    });
  }


  startEdit(): void {
    this.editData = {
      firstName: this.member.firstName,
      lastName: this.member.lastName,
      email: this.member.email,
      phone: this.member.phone,
    };
    this.editMode = true;
  }

  cancelEdit(): void {
    this.editMode = false;
    this.selectedFile = null;
    this.previewUrl = this.getProfileImageUrl(this.member.profileImage);
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      this.selectedFile = input.files[0];
      const reader = new FileReader();
      reader.onload = e => this.previewUrl = e.target?.result as string;
      reader.readAsDataURL(this.selectedFile);
    }
  }
  saveEdit(): void {
    const formData = new FormData();
    formData.append('firstName', this.editData.firstName ?? '');
    formData.append('lastName',  this.editData.lastName  ?? '');
    formData.append('email',     this.editData.email     ?? '');
    formData.append('phone',     String(this.editData.phone ?? ''));
    if (this.selectedFile) {
      formData.append('profileImage', this.selectedFile);
    }

    this.userService.updateProfile(this.member._id, formData).subscribe({
      next: (updated) => {
        this.member = updated;
        this.previewUrl = this.getProfileImageUrl(updated.profileImage);
        this.authService.updateCurrentUser(updated);
        this.editMode = false;
        this.selectedFile = null;
      },
      error: (err) => console.error('Greška pri ažuriranju profila:', err)
    });
  }

  getProfileImageUrl(img: string): string {
    if (!img || img === 'default.png') return 'http://localhost:4000/uploads/default.png';
    return `http://localhost:4000/uploads/${img}`;
  }

  getSpaceName(spaceId: string): string {
    return this.prostori.find(s => s._id === spaceId)?.name ?? '—';
  }

  getSpaceCity(spaceId: string): string {
    return this.prostori.find(s => s._id === spaceId)?.city ?? '—';
  }

  canCancel(rez: Rezervacija): boolean {
    const start = new Date(rez.from).getTime();
    const now = Date.now();
    const diffH = (start - now) / 3600000;
    return diffH >= 12 && rez.status !== 'cancelled';
  }

  cancelReservation(rez: Rezervacija): void {
    rez.status = 'cancelled';
    this.reservationService.updateReservation(rez).subscribe(data=>{})
  }

  sortBy(field: SortField): void {
    if (this.sortField === field) {
      this.sortDir = this.sortDir === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortField = field;
      this.sortDir = 'asc';
    }
  }

  get sortedRezervacije(): Rezervacija[] {
    return [...this.rezervacije].sort((a, b) => {
      let valA: string, valB: string;
      switch (this.sortField) {
        case 'spaceName': valA = this.getSpaceName(a.spaceId); valB = this.getSpaceName(b.spaceId); break;
        case 'city':      valA = this.getSpaceCity(a.spaceId); valB = this.getSpaceCity(b.spaceId); break;
        case 'from':      valA = a.from; valB = b.from; break;
        case 'to':        valA = a.to;   valB = b.to;   break;
        case 'status':    valA = a.status; valB = b.status; break;
        default:          valA = a.from; valB = b.from;
      }
      const cmp = valA.localeCompare(valB);
      return this.sortDir === 'asc' ? cmp : -cmp;
    });
  }

  statusLabel(status: string): string {
    const map: Record<string, string> = {
      pending: 'Na čekanju',
      confirmed: 'Potvrđena',
      cancelled: 'Otkazana',
      no_show: 'Nije se pojavio',
    };
    return map[status] ?? status;
  }

  formatDate(d: string): string {
    if (!d) return '—';
    return new Date(d).toISOString();
  }

  sortIcon(field: SortField): string {
    if (this.sortField !== field) return '↕';
    return this.sortDir === 'asc' ? '↑' : '↓';
  }
}