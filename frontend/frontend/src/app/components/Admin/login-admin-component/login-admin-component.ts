import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../services/auth.service';
import { UserService } from '../../../services/user-service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login-admin-component',
  imports: [FormsModule, RouterLink, CommonModule],
  templateUrl: './login-admin-component.html',
  styleUrl: './login-admin-component.css',
})
export class LoginAdminComponent {
 username = '';
  password = '';
  errorMessage = '';
  isLoading = false;

  service = inject(UserService);
  auth = inject(AuthService);
  router = inject(Router);

  login() {
    if (!this.username || !this.password) {
      this.errorMessage = 'Unesite korisničko ime i lozinku.';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    this.service.login({ username: this.username, password: this.password }).subscribe({
      next: (response) => {
        if (response.user.role !== 'admin') {
          this.errorMessage = 'Pristup odbijen. Samo administratori mogu pristupiti.';
          this.isLoading = false;
          return;
        }

        this.auth.setToken(response.token);
        this.auth.setCurrentUser(response.user);

        this.router.navigate(['/admin/home/users']);
      },
      error: (err) => {
        this.errorMessage = err.error?.error || 'Pogrešno korisničko ime ili lozinka.';
        this.isLoading = false;
      }
    });
  }
}
