import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { User } from '../../../models/user';
import { Space } from '../../../models/spaces';
import { AuthService } from '../../../services/auth.service';
import { UserService } from '../../../services/user-service';
import { SpaceService } from '../../../services/space-service';

@Component({
  selector: 'app-manager-profile-component',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './manager-profile-component.html',
  styleUrl: './manager-profile-component.css',
})
export class ManagerProfileComponent implements OnInit {
  authService  = inject(AuthService);
  userService  = inject(UserService);
  spaceService = inject(SpaceService);

  manager: User = new User();
  spaces: Space[] = [];

  editMode = false;
  editData: Partial<User> = {};
  selectedFile: File | null = null;
  previewUrl = '';
  saveError = '';
  saveSuccess = '';

  ngOnInit(): void {
    this.manager = this.authService.getCurrentUser()!;
    this.previewUrl = this.getImageUrl(this.manager.profileImage);

    this.spaceService.getAllSpaces().subscribe(data => {
      this.spaces = data.filter(s => s.managerId === this.manager._id);
    });
  }

  startEdit(): void {
    this.editData = {
      firstName: this.manager.firstName,
      lastName:  this.manager.lastName,
      email:     this.manager.email,
      phone:     this.manager.phone,
    };
    this.editMode = true;
    this.saveError = '';
    this.saveSuccess = '';
  }

  cancelEdit(): void {
    this.editMode = false;
    this.selectedFile = null;
    this.previewUrl = this.getImageUrl(this.manager.profileImage);
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files?.[0]) {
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

  this.userService.updateProfile(this.manager._id, formData).subscribe(updated => {
    this.manager = updated;
    this.previewUrl = this.getImageUrl(updated.profileImage);
    this.authService.updateCurrentUser(updated);
    this.editMode = false;
    this.selectedFile = null;
    this.saveSuccess = 'Profil je uspešno ažuriran.';
  });
}
  getImageUrl(img: string): string {
    if (!img || img === 'default.png') return 'http://localhost:4000/uploads/default.png';
    return `http://localhost:4000/uploads/${img}`;
  }

  getElementsDisplay(space: Space): string {
    const parts: string[] = [];

    if ((space.openSpace?.numberOfDesks ?? 0) > 0) {
      parts.push(`Otvoreni prostor (${space.openSpace.numberOfDesks} stolova)`);
    }

    (space.offices ?? []).forEach(o => {
      parts.push(`${o.name} (${o.numberOfDesks} stolova)`);
    });

    (space.conferenceRooms ?? []).forEach(r => {
      parts.push(`${r.name}`);
    });

    return parts.join(' · ');
  }
}