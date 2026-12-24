import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { SpaceService } from '../../../services/space-service';
import { AuthService } from '../../../services/auth.service';

interface OfficeForm {
  name: string;
  numberOfDesks: number;
}

interface ConferenceRoomForm {
  name: string;
  equipment: string;
}

@Component({
  selector: 'app-add-space',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-space-component.html',
  styleUrl: './add-space-component.css',
})
export class AddSpaceComponent {
  spaceService = inject(SpaceService);
  authService = inject(AuthService);
  router = inject(Router);

  name = '';
  city = '';
  address = '';
  description = '';
  pricePerHour: number | null = null;
  penaltyLimit: number | null = null;
  openSpaceDesks: number | null = null;

  offices: OfficeForm[] = [];
  newOfficeName = '';
  newOfficeDesks: number | null = null;

  conferenceRooms: ConferenceRoomForm[] = [];
  newRoomName = '';
  newRoomEquipment = '';

  errorMsg = '';
  successMsg = '';
  loading = false;
  jsonError = '';

  addOffice(): void {
    this.errorMsg = '';
    if (!this.newOfficeName.trim()) {
      this.errorMsg = 'Naziv kancelarije je obavezan.'; return;
    }
    if (!this.newOfficeDesks || this.newOfficeDesks <= 0) {
      this.errorMsg = 'Broj stolova mora biti pozitivan broj veći od nule.'; return;
    }
    if (this.offices.some(o => o.name === this.newOfficeName.trim())) {
      this.errorMsg = 'Naziv kancelarije mora biti jedinstven.'; return;
    }
    this.offices.push({ name: this.newOfficeName.trim(), numberOfDesks: this.newOfficeDesks });
    this.newOfficeName = '';
    this.newOfficeDesks = null;
  }

  removeOffice(i: number): void {
    this.offices.splice(i, 1);
  }

  addRoom(): void {
    this.errorMsg = '';
    if (!this.newRoomName.trim()) {
      this.errorMsg = 'Naziv sale je obavezan.'; return;
    }
    if (this.newRoomEquipment.length > 300) {
      this.errorMsg = 'Opis opreme ne sme biti duži od 300 karaktera.'; return;
    }
    if (this.conferenceRooms.some(r => r.name === this.newRoomName.trim())) {
      this.errorMsg = 'Naziv sale mora biti jedinstven.'; return;
    }
    this.conferenceRooms.push({ name: this.newRoomName.trim(), equipment: this.newRoomEquipment.trim() });
    this.newRoomName = '';
    this.newRoomEquipment = '';
  }

  removeRoom(i: number): void {
    this.conferenceRooms.splice(i, 1);
  }

  onJsonFile(event: Event): void {
    this.jsonError = '';
    const file = (event.target as HTMLInputElement).files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target?.result as string);
        this.loadFromJson(data);
      } catch {
        this.jsonError = 'Fajl nije validan JSON.';
      }
    };
    reader.readAsText(file);
  }

  private loadFromJson(data: any): void {
    this.jsonError = '';
    const required = ['name', 'city', 'address', 'description', 'pricePerHour', 'penaltyLimit', 'openSpace'];
    for (const field of required) {
      if (data[field] === undefined) {
        this.jsonError = `JSON fajlu nedostaje polje: "${field}"`; return;
      }
    }
    if (!data.openSpace?.numberOfDesks) {
      this.jsonError = 'JSON mora sadržati openSpace.numberOfDesks.'; return;
    }

    this.name            = data.name;
    this.city            = data.city;
    this.address         = data.address;
    this.description     = data.description;
    this.pricePerHour    = data.pricePerHour;
    this.penaltyLimit    = data.penaltyLimit;
    this.openSpaceDesks  = data.openSpace.numberOfDesks;
    this.offices         = data.offices ?? [];
    this.conferenceRooms = data.conferenceRooms ?? [];
  }

  get equipmentCharsLeft(): number {
    return 300 - this.newRoomEquipment.length;
  }

  submit(): void {
    this.errorMsg = '';
    this.successMsg = '';

    if (!this.name || !this.city || !this.address || !this.description) {
      this.errorMsg = 'Sva osnovna polja su obavezna.'; return;
    }
    if (!this.pricePerHour || this.pricePerHour <= 0) {
      this.errorMsg = 'Cena po satu mora biti pozitivan broj veći od nule.'; return;
    }
    if (!this.penaltyLimit || this.penaltyLimit <= 0) {
      this.errorMsg = 'Broj kaznih prekršaja mora biti pozitivan broj veći od nule.'; return;
    }
    if (!this.openSpaceDesks || this.openSpaceDesks <= 0) {
      this.errorMsg = 'Broj radnih stolova mora biti pozitivan broj veći od nule.'; return;
    }

    this.loading = true;

    const payload = {
      name: this.name,
      city: this.city,
      address: this.address,
      description: this.description,
      pricePerHour: this.pricePerHour,
      penaltyLimit: this.penaltyLimit,
      openSpace: { numberOfDesks: this.openSpaceDesks },
      offices: this.offices,
      conferenceRooms: this.conferenceRooms,
    };

    this.spaceService.createSpace(payload).subscribe(
      data => {
        this.successMsg = 'Prostor je uspešno kreiran i čeka odobrenje administratora.';
        this.loading = false;
        setTimeout(() => this.router.navigate(['/manager/spaces']), 2000);
      },
      (err) => {
        this.errorMsg = err.error?.error ?? 'Greška pri kreiranju prostora.';
        this.loading = false;
      }
    );
  }
}