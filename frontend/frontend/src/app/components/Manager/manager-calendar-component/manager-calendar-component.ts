import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DragDropModule, CdkDrag, CdkDropList } from '@angular/cdk/drag-drop';
import { SpaceService } from '../../../services/space-service';
import { ReservationService } from '../../../services/reservation-service';
import { Space } from '../../../models/spaces';
import { Rezervacija } from '../../../models/reservation';

interface CalendarEvent {
  reservation: Rezervacija;
  dayIndex: number;
  startHour: number;
  endHour: number;
  durationHours: number;
  color: string;
}

@Component({
  selector: 'app-manager-calendar',
  standalone: true,
  imports: [CommonModule, FormsModule, DragDropModule, CdkDrag, CdkDropList],
  templateUrl: './manager-calendar-component.html',
  styleUrl: './manager-calendar-component.css',
})
export class ManagerCalendarComponent implements OnInit {
  spaceService       = inject(SpaceService);
  reservationService = inject(ReservationService);

  spaces: Space[] = [];
  reservations: Rezervacija[] = [];

  selectedSpaceId = '';
  selectedElement = '';
  selectedElementType: 'openSpace' | 'office' | 'conferenceRoom' | '' = '';

  weekStart: Date = new Date();
  weekDays: Date[] = [];
  readonly HOURS   = Array.from({ length: 15 }, (_, i) => i + 7);
  readonly DAYS_SR = ['Pon', 'Uto', 'Sre', 'Čet', 'Pet', 'Sub', 'Ned'];
  readonly COLORS  = ['#c8522a', '#2a7a4b', '#1a5a8a', '#7a3a8a', '#8a6a1a'];

  dragEvent: CalendarEvent | null = null;
  dropError   = '';
  dropSuccess = '';
  events: CalendarEvent[] = [];
  today = new Date();

  ngOnInit(): void {
    this.initWeek();
    this.spaceService.getManagerSpaces().subscribe(
      (spaces) => { this.spaces = spaces; },
      (err) => console.error(err)
    );
  }

  initWeek(): void {
    const today = new Date();
    const day = today.getDay();
    const diff = day === 0 ? -6 : 1 - day;
    const monday = new Date(today);
    monday.setDate(today.getDate() + diff);
    monday.setHours(0, 0, 0, 0);
    this.weekStart = monday;
    this.generateWeekDays();
  }

  generateWeekDays(): void {
    this.weekDays = Array.from({ length: 7 }, (_, i) => {
      const d = new Date(this.weekStart);
      d.setDate(this.weekStart.getDate() + i);
      d.setHours(0, 0, 0, 0);
      return d;
    });
  }

  prevWeek(): void {
    const d = new Date(this.weekStart);
    d.setDate(d.getDate() - 7);
    this.weekStart = d;
    this.generateWeekDays();
    this.buildEvents();
  }

  nextWeek(): void {
    const d = new Date(this.weekStart);
    d.setDate(d.getDate() + 7);
    this.weekStart = d;
    this.generateWeekDays();
    this.buildEvents();
  }

  weekLabel(): string {
    if (!this.weekDays.length) return '';
    const opts: Intl.DateTimeFormatOptions = { day: '2-digit', month: '2-digit' };
    return `${this.weekDays[0].toLocaleDateString('sr-RS', opts)} – ${this.weekDays[6].toLocaleDateString('sr-RS', { ...opts, year: 'numeric' })}`;
  }

  get selectedSpace(): Space | undefined {
    return this.spaces.find(s => s._id === this.selectedSpaceId);
  }

  get elementOptions(): { label: string; value: string; type: 'openSpace' | 'office' | 'conferenceRoom' }[] {
    const sp = this.selectedSpace;
    if (!sp) return [];
    const opts: any[] = [];
    if (sp.openSpace?.numberOfDesks) {
      opts.push({ label: `Open Space (${sp.openSpace.numberOfDesks} stolova)`, value: 'openSpace', type: 'openSpace' });
    }
    (sp.offices ?? []).forEach(o => opts.push({ label: `Kancelarija: ${o.name}`, value: o.name, type: 'office' }));
    (sp.conferenceRooms ?? []).forEach(r => opts.push({ label: `Sala: ${r.name}`, value: r.name, type: 'conferenceRoom' }));
    return opts;
  }

  onSpaceChange(): void {
    this.selectedElement = '';
    this.selectedElementType = '';
    this.events = [];
    this.reservations = [];
    this.dropError = '';
    this.dropSuccess = '';
    if (!this.selectedSpaceId) return;
    this.loadReservations();
  }

  onElementChange(): void {
    this.dropError = '';
    this.dropSuccess = '';
    const opt = this.elementOptions.find(o => o.value === this.selectedElement);
    this.selectedElementType = opt?.type ?? '';
    this.buildEvents();
  }

  loadReservations(): void {
    this.reservationService.getSpaceReservations(this.selectedSpaceId).subscribe(
      (data) => {
        this.reservations = data;
        this.buildEvents();
      },
      (err) => console.error(err)
    );
  }

  private localDateKey(d: Date): string {
    const yyyy = d.getFullYear();
    const mm   = String(d.getMonth() + 1).padStart(2, '0');
    const dd   = String(d.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  }

  buildEvents(): void {
    if (!this.selectedElement || !this.selectedSpaceId) { this.events = []; return; }

    const filtered = this.reservations.filter(r => {
      if (r.status === 'cancelled') return false;
      if (this.selectedElementType === 'openSpace') return r.elementType === 'openSpace';
      return r.elementName === this.selectedElement;
    });

    this.events = filtered
      .map((r, i) => {
        const from = new Date(r.from);
        const to   = new Date(r.to);

        const dayIndex = this.weekDays.findIndex(d =>
          this.localDateKey(d) === this.localDateKey(from)
        );
        if (dayIndex === -1) return null;

        const startHour = from.getHours();
        const endHour   = to.getHours();

        return {
          reservation: r,
          dayIndex,
          startHour,
          endHour,
          durationHours: endHour - startHour,
          color: this.COLORS[i % this.COLORS.length]
        } as CalendarEvent;
      })
      .filter((e): e is CalendarEvent => e !== null);
  }

  getEventsForCell(dayIndex: number, hour: number): CalendarEvent[] {
    return this.events.filter(e => e.dayIndex === dayIndex && e.startHour === hour);
  }

  isCellOccupied(dayIndex: number, hour: number): boolean {
    return this.events.some(e => e.dayIndex === dayIndex && hour >= e.startHour && hour < e.endHour);
  }

  get canDragDrop(): boolean {
    return this.selectedElementType === 'office' || this.selectedElementType === 'conferenceRoom';
  }

  isPast(ev: CalendarEvent): boolean {
    return new Date(ev.reservation.from) < new Date();
  }

  onDragStarted(ev: CalendarEvent): void {
    if (!this.canDragDrop) return;
    if (this.isPast(ev)) return;
    this.dragEvent   = ev;
    this.dropError   = '';
    this.dropSuccess = '';
  }

  onDragOver(event: DragEvent): void {
    event.preventDefault();
  }

  onDrop(dayIndex: number, hour: number): void {
    const ev = this.dragEvent;
    this.dragEvent = null;

    if (!ev || !this.canDragDrop) return;

    if (this.isPast(ev)) {
      this.dropError = 'Ne možete pomerati rezervacije koje su već počele ili su prošle.';
      return;
    }

    if (ev.dayIndex === dayIndex && ev.startHour === hour) return;

    const newEndHour = hour + ev.durationHours;

    if (hour < 7 || newEndHour > 22) {
      this.dropError = 'Termin ne može biti van radnog vremena (07:00–22:00).';
      return;
    }

    const conflict = this.events.some(e => {
      if (e.reservation._id === ev.reservation._id) return false;
      if (e.dayIndex !== dayIndex) return false;
      return e.startHour < newEndHour && e.endHour > hour;
    });

    if (conflict) {
      this.dropError = 'Odabrani termin se preklapa sa postojećom rezervacijom.';
      return;
    }

    const targetDay = this.weekDays[dayIndex];
    const newFrom = new Date(targetDay);
    newFrom.setHours(hour, 0, 0, 0);
    const newTo = new Date(targetDay);
    newTo.setHours(newEndHour, 0, 0, 0);

    const oldDayIndex  = ev.dayIndex;
    const oldStartHour = ev.startHour;
    const oldEndHour   = ev.endHour;
    ev.dayIndex  = dayIndex;
    ev.startHour = hour;
    ev.endHour   = newEndHour;
    ev.reservation.from = newFrom.toISOString();
    ev.reservation.to   = newTo.toISOString();

    this.reservationService.moveReservation(ev.reservation._id, newFrom.toISOString(), newTo.toISOString()).subscribe(
      () => {
        this.dropSuccess = `Termin pomeren na ${targetDay.toLocaleDateString('sr-RS', { day: '2-digit', month: '2-digit' })} ${String(hour).padStart(2, '0')}:00–${String(newEndHour).padStart(2, '0')}:00`;
        setTimeout(() => this.dropSuccess = '', 4000);
      },
      (err) => {
        ev.dayIndex  = oldDayIndex;
        ev.startHour = oldStartHour;
        ev.endHour   = oldEndHour;
        const oldDay = this.weekDays[oldDayIndex];
        const rollbackFrom = new Date(oldDay);
        rollbackFrom.setHours(oldStartHour, 0, 0, 0);
        const rollbackTo = new Date(oldDay);
        rollbackTo.setHours(oldEndHour, 0, 0, 0);
        ev.reservation.from = rollbackFrom.toISOString();
        ev.reservation.to   = rollbackTo.toISOString();
        this.dropError = err.error?.error ?? 'Greška pri pomeranju termina.';
      }
    );
  }

  isToday(d: Date): boolean {
    return this.localDateKey(d) === this.localDateKey(this.today);
  }

  formatHour(h: number): string {
    return `${String(h).padStart(2, '0')}:00`;
  }
}