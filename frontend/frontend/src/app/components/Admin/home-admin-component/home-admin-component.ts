import { Component, OnInit, inject } from '@angular/core';
import { Router, RouterOutlet, RouterLink, RouterLinkActive, NavigationEnd } from '@angular/router';
import { CommonModule, Location } from '@angular/common';
import { AuthService } from '../../../services/auth.service';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-home-admin-component',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './home-admin-component.html',
  styleUrl: './home-admin-component.css',
})
export class HomeAdminComponent implements OnInit {
  sidebarOpen = true;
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
    this.canGoBack = url.includes('/users') || url.includes('/spaces') || url.includes('/stats');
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