import { Component, inject, OnInit, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { User } from '../../../models/user';
import { UserService } from '../../../services/user-service';
import { Space } from '../../../models/spaces';
import { SpaceService } from '../../../services/space-service';

@Component({
  selector: 'app-home-component',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './home-component.html',
  styleUrl: './home-component.css',
})
export class HomeComponent implements OnInit {
  allSpaces: Space[] = [];
  filteredSpaces: Space[] = [];
  top5: Space[] = [];
  cities: string[] = [];
  users: User[] = [];

  searchName: string = '';
  selectedCities: string[] = [];
  dropdownOpen: boolean = false;

  sortDirection: { [key: string]: 'asc' | 'desc' } = { name: 'asc', city: 'asc' };
  activeSortColumn: 'name' | 'city' | null = null;

  private spaceService = inject(SpaceService);
  private userService = inject(UserService);
  private router = inject(Router);

  ngOnInit(): void {
    this.spaceService.getTop5().subscribe(data => this.top5 = data);

    this.userService.getAllUsers().subscribe(data => {
      this.users = data.filter(u => u.status === 'active');
    });

    this.spaceService.getAllSpaces().subscribe(data => {
      this.allSpaces = data.filter(d => d.isActive === true && d.isApproved === true);
      this.filteredSpaces = this.allSpaces;
      this.cities = [...new Set(this.allSpaces.map(s => s.city))].sort();
    });
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    const target = event.target as HTMLElement;
    if (!target.closest('.dropdown-trigger') && !target.closest('.dropdown-menu')) {
      this.dropdownOpen = false;
    }
  }

  toggleDropdown(): void {
    this.dropdownOpen = !this.dropdownOpen;
  }

  onCityToggle(city: string): void {
    if (this.selectedCities.includes(city)) {
      this.selectedCities = this.selectedCities.filter(c => c !== city);
    } else {
      this.selectedCities = [...this.selectedCities, city];
    }
    this.onSearch();
  }

  removeCity(city: string): void {
    this.selectedCities = this.selectedCities.filter(c => c !== city);
    this.onSearch();
  }

  onSearch(): void {
    const nameLower = this.searchName.toLowerCase().trim();
    this.filteredSpaces = this.allSpaces.filter(s => {
      const nameMatch = s.name.toLowerCase().includes(nameLower);
      const cityMatch = this.selectedCities.length === 0 || this.selectedCities.includes(s.city);
      return nameMatch && cityMatch;
    });
    if (this.activeSortColumn) this.applySorting(this.activeSortColumn);
  }

  sort(column: 'name' | 'city'): void {
    if (this.activeSortColumn === column) {
      this.sortDirection[column] = this.sortDirection[column] === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortDirection[column] = 'asc';
    }
    this.activeSortColumn = column;
    this.applySorting(column);
  }

  private applySorting(column: 'name' | 'city'): void {
    const dir = this.sortDirection[column] === 'asc' ? 1 : -1;
    this.filteredSpaces = [...this.filteredSpaces].sort(
      (a, b) => a[column].localeCompare(b[column], 'sr') * dir
    );
  }

  getSortIcon(column: 'name' | 'city'): string {
    if (this.activeSortColumn !== column) return '↕';
    return this.sortDirection[column] === 'asc' ? '↑' : '↓';
  }

  goToDetails(id: string): void {
    this.router.navigate(['/details', id]);
  }

  goToLogin(): void {
    this.router.navigate(['/login']);
  }

  goToRegister(): void {
    this.router.navigate(['/registration']);
  }
}