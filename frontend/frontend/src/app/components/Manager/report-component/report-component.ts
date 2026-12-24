import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SpaceService } from '../../../services/space-service';
import { ReservationService } from '../../../services/reservation-service';
import { Space } from '../../../models/spaces';
import { Rezervacija } from '../../../models/reservation';
import jsPDF from 'jspdf';

interface ElementReport {
  name: string;
  type: 'openSpace' | 'office' | 'conferenceRoom';
  totalSlots: number;
  occupiedSlots: number;
  percentage: number;
}

interface SpaceReport {
  space: Space;
  elements: ElementReport[];
  overallPercentage: number;
}

@Component({
  selector: 'app-report',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './report-component.html',
  styleUrl: './report-component.css',
})
export class ReportComponent implements OnInit {
  spaceService       = inject(SpaceService);
  reservationService = inject(ReservationService);

  spaces: Space[] = [];
  reservations: Rezervacija[] = [];

  selectedYear:  number = new Date().getFullYear();
  selectedMonth: number = new Date().getMonth() + 1;

  report: SpaceReport[] = [];
  loading   = false;
  generated = false;
  errorMsg  = '';

  readonly WORK_HOURS_PER_DAY = 15;

  get monthOptions(): { value: number; label: string }[] {
    return [
      { value: 1,  label: 'Januar'    },
      { value: 2,  label: 'Februar'   },
      { value: 3,  label: 'Mart'      },
      { value: 4,  label: 'April'     },
      { value: 5,  label: 'Maj'       },
      { value: 6,  label: 'Jun'       },
      { value: 7,  label: 'Jul'       },
      { value: 8,  label: 'Avgust'    },
      { value: 9,  label: 'Septembar' },
      { value: 10, label: 'Oktobar'   },
      { value: 11, label: 'Novembar'  },
      { value: 12, label: 'Decembar'  },
    ];
  }

  get yearOptions(): number[] {
    const current = new Date().getFullYear();
    return [current - 2, current - 1, current];
  }

  get selectedMonthLabel(): string {
    return this.monthOptions.find(m => m.value === this.selectedMonth)?.label ?? '';
  }

  get isFutureMonth(): boolean {
    const now = new Date();
    if (this.selectedYear > now.getFullYear()) return true;
    if (this.selectedYear === now.getFullYear() && this.selectedMonth > now.getMonth() + 1) return true;
    return false;
  }

  ngOnInit(): void {
    this.spaceService.getManagerSpaces().subscribe(spaces => {
      this.spaces = spaces;
    });
  }

  generate(): void {
    if (this.isFutureMonth) {
      this.errorMsg = 'Ne mozete generisati izvestaj za buduci mesec.';
      return;
    }
    this.errorMsg  = '';
    this.loading   = true;
    this.generated = false;
    this.report    = [];

    this.reservationService.getManagerReservations().subscribe({
      next: (data) => {
        this.reservations = data;
        this.buildReport();
        this.loading   = false;
        this.generated = true;
      },
      error: () => {
        this.errorMsg = 'Greska pri ucitavanju rezervacija.';
        this.loading  = false;
      }
    });
  }
  private toId(val: any): string {
    if (!val) return '';
    if (typeof val === 'string') return val;
    if (val.$oid) return val.$oid;
    if (val.toString) return val.toString();
    return String(val);
  }

  buildReport(): void {
    const daysInMonth = new Date(this.selectedYear, this.selectedMonth, 0).getDate();
    const totalSlotsPerElement = daysInMonth * this.WORK_HOURS_PER_DAY;

    const monthRez = this.reservations.filter(r => {
      const d = new Date(r.from);
      return d.getUTCFullYear() === this.selectedYear &&
             d.getUTCMonth() + 1 === this.selectedMonth &&
             (r.status === 'confirmed' || r.status === 'no_show');
    });

    this.report = this.spaces.map(space => {
      const spaceId = this.toId(space._id);
      const spaceRez = monthRez.filter(r => this.toId(r.spaceId) === spaceId);
      const elements: ElementReport[] = [];

      if (space.openSpace?.numberOfDesks) {
        const oRez    = spaceRez.filter(r => r.elementType === 'openSpace');
        const occupied = this.calcOccupiedHours(oRez);
        elements.push({
          name: 'Open Space',
          type: 'openSpace',
          totalSlots: totalSlotsPerElement,
          occupiedSlots: occupied,
          percentage: Math.round((occupied / totalSlotsPerElement) * 100)
        });
      }

      (space.offices ?? []).forEach(office => {
        const oRez    = spaceRez.filter(r => r.elementType === 'office' && r.elementName === office.name);
        const occupied = this.calcOccupiedHours(oRez);
        elements.push({
          name: office.name,
          type: 'office',
          totalSlots: totalSlotsPerElement,
          occupiedSlots: occupied,
          percentage: Math.round((occupied / totalSlotsPerElement) * 100)
        });
      });

      (space.conferenceRooms ?? []).forEach(room => {
        const oRez    = spaceRez.filter(r => r.elementType === 'conferenceRoom' && r.elementName === room.name);
        const occupied = this.calcOccupiedHours(oRez);
        elements.push({
          name: room.name,
          type: 'conferenceRoom',
          totalSlots: totalSlotsPerElement,
          occupiedSlots: occupied,
          percentage: Math.round((occupied / totalSlotsPerElement) * 100)
        });
      });

      const overall = elements.length
        ? Math.round(elements.reduce((sum, e) => sum + e.percentage, 0) / elements.length)
        : 0;

      return { space, elements, overallPercentage: overall };
    });
  }

  calcOccupiedHours(rez: Rezervacija[]): number {
    let total = 0;
    rez.forEach(r => {
      const from   = new Date(r.from);
      const to     = new Date(r.to);
      const startH = Math.max(from.getUTCHours(), 7);
      const endH   = Math.min(to.getUTCHours(), 22);
      if (endH > startH) total += endH - startH;
    });
    return total;
  }

  elementTypeLabel(type: string): string {
    const map: Record<string, string> = {
      openSpace:      'Open Space',
      office:         'Kancelarija',
      conferenceRoom: 'Konf. sala',
    };
    return map[type] ?? type;
  }

  barColor(pct: number): string {
    if (pct >= 75) return '#2a7a4b';
    if (pct >= 40) return '#c8522a';
    return '#9e9892';
  }

 downloadPdf(): void {
  const doc    = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const pageW  = 210;
  const margin = 14;
  let y = 18;

  const t = (s: string) => s
    .replace(/č/g,'c').replace(/Č/g,'C')
    .replace(/ć/g,'c').replace(/Ć/g,'C')
    .replace(/š/g,'s').replace(/Š/g,'S')
    .replace(/ž/g,'z').replace(/Ž/g,'Z')
    .replace(/đ/g,'dj').replace(/Đ/g,'Dj')
    .replace(/—/g,'-');

  doc.setFillColor(55, 45, 38);
  doc.rect(0, 0, pageW, 30, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.setTextColor(235, 225, 210);
  doc.text(t('Mesecni izvestaj o popunjenosti'), margin, y);
  y += 7;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(185, 170, 150);
  doc.text(t(`Period: ${this.selectedMonthLabel} ${this.selectedYear}`), margin, y);
  doc.text(t(`Generisano: ${new Date().toLocaleDateString('sr-RS')}`), pageW - margin, y, { align: 'right' });
  y = 40;

  this.report.forEach(sr => {
    if (y > 255) { doc.addPage(); y = 18; }

    doc.setFillColor(248, 244, 238);
    doc.rect(margin, y, pageW - 2 * margin, 16, 'F');
    doc.setDrawColor(218, 208, 195);
    doc.rect(margin, y, pageW - 2 * margin, 16);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(50, 38, 28);
    doc.text(t(`${sr.space.name}  -  ${sr.space.city}`), margin + 3, y + 6);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(145, 125, 105);
    doc.text(t(`${sr.space.address}  |  ${sr.space.companyName}`), margin + 3, y + 11);

    const [or, og, ob] = sr.overallPercentage >= 75 ? [80, 148, 108] : sr.overallPercentage >= 40 ? [188, 120, 72] : [155, 148, 138];
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(or, og, ob);
    doc.text(`${sr.overallPercentage}%`, pageW - margin - 3, y + 7, { align: 'right' });
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7);
    doc.setTextColor(165, 148, 128);
    doc.text(t('ukupno'), pageW - margin - 3, y + 12, { align: 'right' });

    y += 18;

    const colW   = [58, 28, 22, 22, 48];
    const rowH   = 8;
    const headers = ['Element', 'Tip', 'Zauz.(h)', 'Ukup.(h)', t('Popunjenost')];

    doc.setFillColor(242, 238, 232);
    doc.rect(margin, y, pageW - 2 * margin, rowH, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(168, 148, 125);
    let x = margin + 2;
    headers.forEach((h, i) => { doc.text(h, x, y + 5.5); x += colW[i]; });
    y += rowH;

    sr.elements.forEach((el, idx) => {
      if (y > 270) { doc.addPage(); y = 18; }

      if (idx % 2 === 1) {
        doc.setFillColor(252, 250, 247);
        doc.rect(margin, y, pageW - 2 * margin, rowH, 'F');
      }

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.setTextColor(60, 46, 34);

      x = margin + 2;
      const vals = [
        t(el.name),
        t(this.elementTypeLabel(el.type)),
        String(el.occupiedSlots),
        String(el.totalSlots),
        ''
      ];
      vals.forEach((v, i) => { doc.text(v, x, y + 5.5); x += colW[i]; });

      const barStartX = margin + colW[0] + colW[1] + colW[2] + colW[3] + 2;
      const pctLabelW = 10;
      const barW      = colW[4] - pctLabelW - 6;
      const barY      = y + 2.5;
      const barH      = 3;

      doc.setFillColor(215, 210, 202);
      doc.roundedRect(barStartX, barY, barW, barH, 1, 1, 'F');

      const fillW = barW * Math.min(el.percentage, 100) / 100;
      if (fillW > 0) {
        const [fr, fg, fb] = el.percentage >= 75 ? [80, 148, 108] : el.percentage >= 40 ? [188, 120, 72] : [172, 162, 148];
        doc.setFillColor(fr, fg, fb);
        doc.roundedRect(barStartX, barY, fillW, barH, 1, 1, 'F');
      }

      const [tr2, tg2, tb2] = el.percentage >= 75 ? [80, 148, 108] : el.percentage >= 40 ? [188, 120, 72] : [148, 138, 125];
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.5);
      doc.setTextColor(tr2, tg2, tb2);
      doc.text(`${el.percentage}%`, barStartX + barW + 2, y + 5.5);

      y += rowH;
    });

    doc.setDrawColor(218, 208, 195);
    doc.rect(margin, y - rowH * sr.elements.length - rowH, pageW - 2 * margin, rowH * (sr.elements.length + 1));

    y += 12;
  });

  doc.setFont('helvetica', 'italic');
  doc.setFontSize(7.5);
  doc.setTextColor(188, 175, 158);
  doc.text(t('Izvestaj generisan automatski - CoworkingHub'), pageW / 2, 290, { align: 'center' });

  const fileName = t(`izvestaj_${this.selectedMonthLabel}_${this.selectedYear}`).toLowerCase().replace(/ /g, '_');
  doc.save(`${fileName}.pdf`);
}
}