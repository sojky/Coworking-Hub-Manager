import { Component, inject, OnInit, OnDestroy } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { ReservationService } from '../../../services/reservation-service';
import { SpaceService } from '../../../services/space-service';
import { UserService } from '../../../services/user-service';
import { Rezervacija } from '../../../models/reservation';
import { Space } from '../../../models/spaces';
import { User } from '../../../models/user';

type FilterType = 'all' | 'pending' | 'confirmed' | 'no_show' | 'cancelled';

@Component({
  selector: 'app-manager-reservations',
  standalone: true,
  imports: [CommonModule, DatePipe],
  templateUrl: './manager-reservations-component.html',
  styleUrl: './manager-reservations-component.css',
})
export class ManagerReservationsComponent implements OnInit, OnDestroy {
  reservationService = inject(ReservationService);
  spaceService = inject(SpaceService);
  userService = inject(UserService);

  rezervacije: Rezervacija[] = [];
  prostori: Space[] = [];
  sviKorisnici: User[] = [];
  activeFilter: FilterType = 'all';
  banMsg: string = '';
  loading = true;

  private timer: any;

  ngOnInit(): void {
    this.load();
    this.timer = setInterval(() => this.refreshView(), 60000);
  }

  ngOnDestroy(): void {
    if (this.timer) clearInterval(this.timer);
  }

  load(): void {
    this.loading = true;
    
    this.userService.getAllUsers().subscribe(users => {
      this.sviKorisnici = users;

      this.spaceService.getManagerSpaces().subscribe(spaces => {
        this.prostori = spaces;

        this.reservationService.getManagerReservations().subscribe(data => {
          this.rezervacije = data;
          this.loading = false;
        });
      });
    });
  }

  getMemberName(memberId: string): string {
    const u = this.sviKorisnici.find(user => user._id === memberId);
    if (u) {
      return `${u.firstName} ${u.lastName}`;
    }
    return '—';
  }

  refreshView(): void {
    this.rezervacije = [...this.rezervacije];
  }

  get filtered(): Rezervacija[] {
    if (this.activeFilter === 'all') return this.rezervacije;
    return this.rezervacije.filter(r => r.status === this.activeFilter);
  }

  getSpaceName(spaceId: string): string {
    return this.prostori.find(s => s._id === spaceId)?.name ?? '—';
  }

  getSpaceCity(spaceId: string): string {
    return this.prostori.find(s => s._id === spaceId)?.city ?? '—';
  }

  canAct(rez: Rezervacija): boolean {
    if (rez.status === 'cancelled' || rez.status === 'confirmed' || rez.status === 'no_show') return false;
    const start = new Date(rez.from).getTime();
    const diffMin = (Date.now() - start) / 60000;
    return diffMin >= 10;
  }

  isPending(rez: Rezervacija): boolean {
    if (rez.status !== 'pending') return false;
    const start = new Date(rez.from).getTime();
    const diffMin = (Date.now() - start) / 60000;
    return diffMin < 10;
  }

  confirm(rez: Rezervacija): void {
    this.banMsg = '';
    this.reservationService.confirmOrNoShow(rez._id, 'confirmed').subscribe(res => {
      rez.status = 'confirmed';
      this.rezervacije = [...this.rezervacije];
    });
  }

  noShow(rez: Rezervacija): void {
    this.banMsg = '';
    this.reservationService.confirmOrNoShow(rez._id, 'no_show').subscribe(res => {
      rez.status = 'no_show';
      this.rezervacije = [...this.rezervacije];
      if (res.banned) {
        this.banMsg = res.message ?? 'Član je banovan sa ovog prostora.';
      }
    });
  }

  setFilter(f: FilterType): void {
    this.activeFilter = f;
  }

  statusLabel(s: string): string {
    const map: Record<string, string> = {
      pending: 'Na čekanju',
      confirmed: 'Potvrđena',
      cancelled: 'Otkazana',
      no_show: 'Nije se pojavio',
    };
    return map[s] ?? s;
  }

  minutesSinceStart(rez: Rezervacija): number {
    return Math.floor((Date.now() - new Date(rez.from).getTime()) / 60000);
  }
}