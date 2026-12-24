import { Component, inject, OnInit } from '@angular/core';
import { Router, RouterOutlet, RouterLink, RouterLinkActive, NavigationEnd } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../services/auth.service';
import { User } from '../../../models/user';
import { Location } from '@angular/common';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-home-member-component',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './home-member-component.html',
  styleUrl: './home-member-component.css',
})
export class HomeMemberComponent implements OnInit {
  sidebarOpen = false;
  canGoBack = false;

  authService = inject(AuthService);
  router = inject(Router);
  location = inject(Location);

  ngOnInit(): void {
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe(() => {
      this.updateBackButtonState();
    });
    this.updateBackButtonState();
  }

  updateBackButtonState(): void {
    const url = this.router.url;
    this.canGoBack = url.includes('/profile') || url.includes('/search') || url.includes('/spaces');
  }

  toggleSidebar(): void {
    this.sidebarOpen = !this.sidebarOpen;
  }

  goBack(): void {
    this.location.back();
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}