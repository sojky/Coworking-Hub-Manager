import { Component, OnInit, inject } from '@angular/core';
import { Router, RouterOutlet, RouterLink, RouterLinkActive, NavigationEnd } from '@angular/router';
import { CommonModule, Location } from '@angular/common';
import { AuthService } from '../../../services/auth.service';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-home-manager-component',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './home-manager-component.html',
  styleUrl: './home-manager-component.css',
})
export class HomeManagerComponent implements OnInit {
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
    this.canGoBack = url.includes('/profile') || url.includes('/addSpace') || 
                     url.includes('/reservations') || url.includes('/calendar') || url.includes('/reports');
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