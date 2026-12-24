import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { User } from '../../../models/user';
import { UserService } from '../../../services/user-service';

type TabType = 'all' | 'pending';

@Component({
  selector: 'app-admin-users-component',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-users-component.html',
  styleUrl: './admin-users-component.css',
})
export class AdminUsersComponent implements OnInit {
  userService = inject(UserService);

  users: User[] = [];
  loading = false;
  activeTab: TabType = 'all';

  editingUser: User | null = null;
  editData: Partial<User> = {};

  deletingUserId: string | null = null;

  searchQuery = '';
  roleFilter  = '';

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading = true;
    this.userService.getAllUsers().subscribe(data => {
      this.users   = data;
      this.loading = false;
    });
  }

  get pending(): User[] {
    return this.users.filter(u => u.status === 'pending');
  }

  get filtered(): User[] {
    let list = this.activeTab === 'pending' ? this.pending : this.users;
    if (this.searchQuery.trim()) {
      const q = this.searchQuery.toLowerCase();
      list = list.filter(u =>
        u.username.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        u.firstName.toLowerCase().includes(q) ||
        u.lastName.toLowerCase().includes(q)
      );
    }
    if (this.roleFilter) {
      list = list.filter(u => u.role === this.roleFilter);
    }
    return list;
  }

  approve(user: User): void {
    this.userService.updateUserStatus(user._id, 'active').subscribe(() => {
      user.status = 'active';
    });
  }

  reject(user: User): void {
    this.userService.updateUserStatus(user._id, 'rejected').subscribe(() => {
      user.status = 'rejected';
    });
  }

  startEdit(user: User): void {
    this.editingUser = user;
    this.editData = {
      firstName: user.firstName,
      lastName:  user.lastName,
      email:     user.email,
      phone:     user.phone,
      role:      user.role,
      status:    user.status,
    };
  }

  cancelEdit(): void {
    this.editingUser = null;
    this.editData    = {};
  }

  saveEdit(): void {
    if (!this.editingUser) return;
    this.userService.adminUpdateUser(this.editingUser._id, this.editData).subscribe(updated => {
      const idx = this.users.findIndex(u => u._id === this.editingUser!._id);
      if (idx !== -1) this.users[idx] = updated;
      this.editingUser = null;
    });
  }

  confirmDelete(userId: string): void {
    this.deletingUserId = userId;
  }

  cancelDelete(): void {
    this.deletingUserId = null;
  }

  deleteUser(): void {
    if (!this.deletingUserId) return;
    this.userService.deleteUser(this.deletingUserId).subscribe(() => {
      this.users = this.users.filter(u => u._id !== this.deletingUserId);
      this.deletingUserId = null;
    });
  }

  statusLabel(s: string): string {
    const map: Record<string, string> = {
      active: 'Aktivan', pending: 'Na čekanju', rejected: 'Odbijen'
    };
    return map[s] ?? s;
  }

  roleLabel(r: string): string {
    const map: Record<string, string> = {
      admin: 'Admin', member: 'Član', manager: 'Menadžer'
    };
    return map[r] ?? r;
  }

  profileUrl(img: string): string {
    if (!img || img === 'default.png') return 'http://localhost:4000/uploads/default.png';
    return `http://localhost:4000/uploads/${img}`;
  }
}