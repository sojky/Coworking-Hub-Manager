import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {

  constructor(private authService: AuthService, private router: Router) {}

  canActivate(): boolean {
    if (this.authService.isLoggedIn()) {
      const user = this.authService.getCurrentUser();
      if (user?.role === 'member') {
      this.router.navigate(['/member/home']);
    } else if (user?.role === 'manager') {
      this.router.navigate(['/manager/home']);
    } else {
      this.router.navigate(['/']);
    }
      return false;
    }
    return true;
  }
}