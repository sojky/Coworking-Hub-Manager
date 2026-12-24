import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Space } from '../../../models/spaces';
import { SpaceService } from '../../../services/space-service';

type SpaceType = 'openSpace' | 'office' | 'conferenceRoom' | null;
type SortField = 'name' | 'city';
type SortDir = 'asc' | 'desc';

@Component({
  selector: 'app-search-component',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './search-component.html',
  styleUrl: './search-component.css',
})
export class SearchComponent implements OnInit {
  spaceService = inject(SpaceService);
  router = inject(Router);

  allSpaces: Space[] = [];

  searchName: string = '';
  selectedCities: string[] = [];
  selectedType: SpaceType = null;
  officeSize: number | null = null;
  officeSizeError: string = '';

  sortField: SortField = 'name';
  sortDir: SortDir = 'asc';

  cityDropdownOpen = false;

  ngOnInit(): void {
    this.spaceService.getAllSpaces().subscribe(data => {
      this.allSpaces = data.filter(s => s.isActive && s.isApproved);
    });
  }

  get availableCities(): string[] {
    const cities = this.allSpaces.map(s => s.city);
    return [...new Set(cities)].sort();
  }

  toggleCity(city: string): void {
    const idx = this.selectedCities.indexOf(city);
    if (idx === -1) this.selectedCities.push(city);
    else this.selectedCities.splice(idx, 1);
  }

  isCitySelected(city: string): boolean {
    return this.selectedCities.includes(city);
  }

  removeCityTag(city: string): void {
    this.selectedCities = this.selectedCities.filter(c => c !== city);
  }

  selectType(type: SpaceType): void {
    if (this.selectedType === type) {
      this.selectedType = null;
      this.officeSize = null;
      this.officeSizeError = '';
    } else {
      this.selectedType = type;
      if (type !== 'office') {
        this.officeSize = null;
        this.officeSizeError = '';
      }
    }
  }

  onOfficeSizeChange(): void {
    if (this.officeSize !== null && this.officeSize < 1) {
      this.officeSizeError = 'Broj mesta mora biti veći od 0.';
    } else {
      this.officeSizeError = '';
    }
  }

  isTypeDisabled(type: SpaceType): boolean {
    return this.selectedType !== null && this.selectedType !== type;
  }

  get filteredSpaces(): Space[] {
    let result = [...this.allSpaces];

    if (this.searchName.trim()) {
      const q = this.searchName.trim().toLowerCase();
      result = result.filter(s => s.name.toLowerCase().includes(q));
    }

    if (this.selectedCities.length > 0) {
      result = result.filter(s => this.selectedCities.includes(s.city));
    }

    if (this.selectedType === 'openSpace') {
      result = result.filter(s => s.openSpace?.numberOfDesks > 0);
    }

    if (this.selectedType === 'office') {
      if (this.officeSize && this.officeSize > 0) {
        result = result.filter(s =>
          s.offices?.some(o => o.numberOfDesks >= this.officeSize!)
        );
      } else if (!this.officeSizeError) {
        result = result.filter(s => s.offices?.length > 0);
      }
    }

    if (this.selectedType === 'conferenceRoom') {
      result = result.filter(s => s.conferenceRooms?.length > 0);
    }

    return result.sort((a, b) => {
      const valA = a[this.sortField].toLowerCase();
      const valB = b[this.sortField].toLowerCase();
      const cmp = valA.localeCompare(valB, 'sr');
      return this.sortDir === 'asc' ? cmp : -cmp;
    });
  }

  sortBy(field: SortField): void {
    if (this.sortField === field) {
      this.sortDir = this.sortDir === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortField = field;
      this.sortDir = 'asc';
    }
  }

  sortIcon(field: SortField): string {
    if (this.sortField !== field) return '↕';
    return this.sortDir === 'asc' ? '↑' : '↓';
  }

  goToDetails(id: string): void {
    this.router.navigate(['/member/home/spaces', id]);
  }

  resetFilters(): void {
    this.searchName = '';
    this.selectedCities = [];
    this.selectedType = null;
    this.officeSize = null;
    this.officeSizeError = '';
  }

  typeLabel(type: SpaceType): string {
    const map: Record<string, string> = {
      openSpace: 'Radni sto (open space)',
      office: 'Odvojena kancelarija',
      conferenceRoom: 'Konferencijska sala',
    };
    return type ? map[type] : '';
  }
}