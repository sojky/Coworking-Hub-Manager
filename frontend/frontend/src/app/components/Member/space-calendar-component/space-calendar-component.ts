import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Space } from '../../../models/spaces';
import { Rezervacija } from '../../../models/reservation';
import { ReservationService } from '../../../services/reservation-service';

interface SlotInfo { reserved: boolean; }
interface ElementSlots {
  id: string;
  type: string;
  name: string;
  slots: Record<string, SlotInfo[]>;
}

@Component({
  selector: 'app-space-calendar',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './space-calendar-component.html',
  styleUrl: './space-calendar-component.css',
})
export class SpaceCalendarComponent implements OnChanges {

  private getMonday(d: Date): Date {
    const date = new Date(d);
    const day = date.getUTCDay();
    const diff = date.getUTCDate() - day + (day === 0 ? -6 : 1);
    return new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), diff));
  }

  @Input() space!: Space;
  @Input() reservations: Rezervacija[] = [];
  @Input() selectedType: 'openSpace' | 'office' | 'conferenceRoom' | null = null;
  @Input() memberId = '';

  String = String;

  today = new Date();
  weekStart = this.getMonday(new Date());

  weekDays: Date[] = this.buildWeekDays();

  HOURS = Array.from({ length: 15 }, (_, i) => i + 7);

  elements: ElementSlots[] = [];
  currentElementIndex = 0;
  get currentElement(): ElementSlots | null { return this.elements[this.currentElementIndex] ?? null; }

  selectionStart: { dayIndex: number; hour: number } | null = null;
  selectionEnd:   { dayIndex: number; hour: number } | null = null;
  isDragging = false;

  bookingError = '';
  bookingSuccess = '';

  constructor(private reservationService: ReservationService) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['space'] || changes['reservations'] || changes['selectedType']) {
      this.buildElements();
    }
  }

  private buildWeekDays(): Date[] {
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(this.weekStart);
      d.setUTCDate(d.getUTCDate() + i);
      return d;
    });
  }

  prevWeek(): void {
    const d = new Date(this.weekStart);
    d.setUTCDate(d.getUTCDate() - 7);
    this.weekStart = d;
    this.weekDays = this.buildWeekDays();
    this.clearSelection();
  }

  nextWeek(): void {
    const d = new Date(this.weekStart);
    d.setUTCDate(d.getUTCDate() + 7);
    this.weekStart = d;
    this.weekDays = this.buildWeekDays();
    this.clearSelection();
  }

  weekLabel(): string {
    const end = new Date(this.weekStart);
    end.setUTCDate(end.getUTCDate() + 6);
    const fmt = (d: Date) =>
      `${String(d.getUTCDate()).padStart(2,'0')}.${String(d.getUTCMonth()+1).padStart(2,'0')}.`;
    return `${fmt(this.weekStart)} – ${fmt(end)}${end.getUTCFullYear()}`;
  }

  dayLabel(d: Date): string {
    const names = ['NED','PON','UTO','SRE','ČET','PET','SUB'];
    return `${names[d.getUTCDay()]}\n${String(d.getUTCDate()).padStart(2,'0')}.${String(d.getUTCMonth()+1).padStart(2,'0')}.`;
  }

  isToday(d: Date): boolean {
    return this.dateKey(d) === this.dateKey(this.today);
  }

  dateKey(d: Date): string {
    return `${d.getUTCFullYear()}-${String(d.getUTCMonth()+1).padStart(2,'0')}-${String(d.getUTCDate()).padStart(2,'0')}`;
  }

  formatHour(h: number): string { return `${String(h).padStart(2,'0')}:00`; }

  prevElement(): void {
    if (this.currentElementIndex > 0) { this.currentElementIndex--; this.clearSelection(); }
  }
  nextElement(): void {
    if (this.currentElementIndex < this.elements.length - 1) { this.currentElementIndex++; this.clearSelection(); }
  }

  private buildElements(): void {
    if (!this.space) return;
    const elements: ElementSlots[] = [];

    const addEl = (id: string, type: string, name: string) => {
      const slots: Record<string, SlotInfo[]> = {};
      for (const rez of this.reservations) {
        if (rez.elementName !== name) continue;
        const from = new Date(rez.from);
        const to   = new Date(rez.to);
        const key  = this.dateKey(from);
        if (!slots[key]) slots[key] = Array(15).fill(null).map(() => ({ reserved: false }));
        for (let h = from.getUTCHours(); h < to.getUTCHours(); h++) {
          const idx = h - 7;
          if (idx >= 0 && idx < 15) slots[key][idx] = { reserved: true };
        }
      }
      elements.push({ id, type, name, slots });
    };

    if (!this.selectedType || this.selectedType === 'openSpace') {
      if (this.space.openSpace?.numberOfDesks) {
        addEl('openSpace', 'Open Space', 'Otvoreni radni prostor');
      }
    }
    if (!this.selectedType || this.selectedType === 'office') {
      for (const o of this.space.offices ?? []) {
        addEl(o._id ?? o.name, 'Kancelarija', o.name);
      }
    }
    if (!this.selectedType || this.selectedType === 'conferenceRoom') {
      for (const r of this.space.conferenceRooms ?? []) {
        addEl(r._id ?? r.name, 'Konferencijska sala', r.name);
      }
    }

    this.elements = elements;
    this.currentElementIndex = 0;
    this.clearSelection();
  }

  isPast(dayIndex: number, hour: number): boolean {
  const day = this.weekDays[dayIndex];
  const slotEnd = new Date(Date.UTC(
    day.getUTCFullYear(), day.getUTCMonth(), day.getUTCDate(), hour + 1
  ));
  return slotEnd <= new Date();
}


  onCellMouseDown(dayIndex: number, hour: number): void {
    if (this.isReserved(dayIndex, hour)) return;
    if (this.isPast(dayIndex, hour)) return;
    this.isDragging = true;
    this.selectionStart = { dayIndex, hour };
    this.selectionEnd   = { dayIndex, hour };
    this.bookingError = '';
    this.bookingSuccess = '';
  }

  onCellMouseEnter(dayIndex: number, hour: number): void {
    if (!this.isDragging || !this.selectionStart) return;
    if (dayIndex !== this.selectionStart.dayIndex) return;
    this.selectionEnd = { dayIndex, hour };
  }

  onCellMouseUp(): void {
    this.isDragging = false;
  }

  isSelected(dayIndex: number, hour: number): boolean {
    if (!this.selectionStart || !this.selectionEnd) return false;
    if (dayIndex !== this.selectionStart.dayIndex) return false;
    const minH = Math.min(this.selectionStart.hour, this.selectionEnd.hour);
    const maxH = Math.max(this.selectionStart.hour, this.selectionEnd.hour);
    return hour >= minH && hour <= maxH;
  }

  isReserved(dayIndex: number, hour: number): boolean {
    if (!this.currentElement) return false;
    const day = this.weekDays[dayIndex];
    const key = this.dateKey(day);
    return this.currentElement.slots[key]?.[hour - 7]?.reserved ?? false;
  }

  hasSelectionConflict(): boolean {
    if (!this.selectionStart || !this.selectionEnd) return false;
    const dayIndex = this.selectionStart.dayIndex;
    const minH = Math.min(this.selectionStart.hour, this.selectionEnd.hour);
    const maxH = Math.max(this.selectionStart.hour, this.selectionEnd.hour);
    for (let h = minH; h <= maxH; h++) {
      if (this.isReserved(dayIndex, h)) return true;
    }
    return false;
  }

  get selectedDateLabel(): string {
    if (!this.selectionStart) return '';
    const day = this.weekDays[this.selectionStart.dayIndex];
    return `${String(day.getUTCDate()).padStart(2,'0')}.${String(day.getUTCMonth()+1).padStart(2,'0')}.${day.getUTCFullYear()}.`;
  }

  get fromHourLabel(): string {
    if (!this.selectionStart || !this.selectionEnd) return '';
    return this.formatHour(Math.min(this.selectionStart.hour, this.selectionEnd.hour));
  }

  get toHourLabel(): string {
    if (!this.selectionStart || !this.selectionEnd) return '';
    return this.formatHour(Math.max(this.selectionStart.hour, this.selectionEnd.hour) + 1);
  }

  canBook(): boolean {
    return !!this.selectionStart && !!this.selectionEnd && !this.hasSelectionConflict();
  }

  clearSelection(): void {
    this.selectionStart = null;
    this.selectionEnd = null;
    this.isDragging = false;
    this.bookingError = '';
    this.bookingSuccess = '';
  }

  book(): void {
    if (!this.canBook() || !this.currentElement || !this.selectionStart || !this.selectionEnd) return;

    const day = this.weekDays[this.selectionStart.dayIndex];
    const minH = Math.min(this.selectionStart.hour, this.selectionEnd.hour);
    const maxH = Math.max(this.selectionStart.hour, this.selectionEnd.hour) + 1;

    const fromDate = new Date(Date.UTC(day.getUTCFullYear(), day.getUTCMonth(), day.getUTCDate(), minH));
    const toDate   = new Date(Date.UTC(day.getUTCFullYear(), day.getUTCMonth(), day.getUTCDate(), maxH));

    const elementType = this.currentElement.type === 'Open Space'
      ? 'openSpace'
      : this.currentElement.type === 'Kancelarija'
      ? 'office'
      : 'conferenceRoom';

    const payload: Rezervacija = new Rezervacija();
    payload.spaceId     = this.space._id; 
    payload.memberId    = this.memberId;
    payload.elementId   = this.currentElement.id;
    payload.elementName = this.currentElement.name;
    payload.elementType = elementType as any;
    payload.from        = fromDate.toISOString();
    payload.to          = toDate.toISOString();
    payload.status      = 'pending';
    payload.createdAt   = new Date().toISOString();

    this.reservationService.createReservation(payload).subscribe({
      next: () => {
        this.bookingSuccess = `✓ Rezervacija uspešno kreirana: ${this.selectedDateLabel} ${this.fromHourLabel}–${this.toHourLabel}`;

        const key = this.dateKey(day);
        if (!this.currentElement!.slots[key]) {
          this.currentElement!.slots[key] = Array(15).fill(null).map(() => ({ reserved: false }));
        }
        for (let h = minH; h < maxH; h++) {
          const idx = h - 7;
          if (idx >= 0 && idx < 15) this.currentElement!.slots[key][idx] = { reserved: true };
        }
        this.clearSelection();
      },
      error: e => {
        this.bookingError = e.error?.error ?? 'Nemate pravo da rezervisete ovaj prostor.';
      }
    });
  }
}