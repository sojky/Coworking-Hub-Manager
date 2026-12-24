import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { UserService } from '../../../services/user-service';
import { AuthService } from '../../../services/auth.service';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterLink],
  templateUrl: './login-component.html',
  styleUrl: './login-component.css',
})
export class LoginComponent {
  username = '';
  password = '';
  errorMessage = '';
  isLoading = false;

  service = inject(UserService);
  auth    = inject(AuthService);
  router  = inject(Router);

  login(): void {
    if (!this.username || !this.password) {
      this.errorMessage = 'Unesite korisničko ime i lozinku.';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    this.service.login({ username: this.username, password: this.password }).subscribe({
      next: (response) => {
        if (response.user.role !== 'member' && response.user.role !== 'manager') {
          this.errorMessage = 'Pristup odbijen. Koristite admin login.';
          this.isLoading = false;
          return;
        }

        if (response.user.status === 'pending') {
          this.errorMessage = 'Vaš nalog čeka na odobrenje administratora.';
          this.isLoading = false;
          return;
        }

        if (response.user.status === 'rejected') {
          this.errorMessage = 'Vaš zahtev za registraciju je odbijen.';
          this.isLoading = false;
          return;
        }

        this.auth.setToken(response.token);
        this.auth.setCurrentUser(response.user);

        switch (response.user.role) {
          case 'manager': this.router.navigate(['/manager/home/profile']); break;
          case 'member':  this.router.navigate(['/member/home/profile']);  break;
        }
      },
      error: (error: HttpErrorResponse) => {
        this.isLoading = false;
        if (error.status === 401) {
          this.errorMessage = 'Pogrešno korisničko ime ili lozinka.';
        } else if (error.error?.error) {
          this.errorMessage = error.error.error;
        } else {
          this.errorMessage = 'Došlo je do greške pri prijavi.';
        }
      }
    });
  }
}