import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SpaceService } from '../../../services/space-service';
import { ReservationService } from '../../../services/reservation-service';
import { Space } from '../../../models/spaces';
import { Rezervacija } from '../../../models/reservation';
import { BaseChartDirective } from 'ng2-charts';
import { ChartData, ChartOptions } from 'chart.js';
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

@Component({
  selector: 'app-admin-stats',
  standalone: true,
  imports: [CommonModule, FormsModule, BaseChartDirective],
  templateUrl: './admin-stats-component.html',
  styleUrl: './admin-stats-component.css',
})
export class AdminStatsComponent implements OnInit {
  spaceService       = inject(SpaceService);
  reservationService = inject(ReservationService);

  spaces: Space[] = [];
  reservations: Rezervacija[] = [];
  loading = false;

  popularityData: ChartData<'bar'> = { labels: [], datasets: [] };
  popularityOptions: ChartOptions<'bar'> = {
    responsive: true,
    plugins: {
      legend: { display: false },
      title: { display: true, text: 'Popularnost prostora (lajkovi)', font: { size: 14 } }
    },
    scales: { y: { beginAtZero: true } }
  };

  revenueData: ChartData<'bar'> = { labels: [], datasets: [] };
  revenueOptions: ChartOptions<'bar'> = {
    responsive: true,
    plugins: {
      legend: { display: false },
      title: { display: true, text: 'Procenjeni prihodi po prostoru (RSD)', font: { size: 14 } }
    },
    scales: { y: { beginAtZero: true } }
  };

  statusData: ChartData<'doughnut'> = { labels: [], datasets: [] };
  statusOptions: ChartOptions<'doughnut'> = {
    responsive: true,
    plugins: {
      legend: { position: 'bottom' },
      title: { display: true, text: 'Rezervacije po statusu', font: { size: 14 } }
    }
  };

  monthlyData: ChartData<'line'> = { labels: [], datasets: [] };
  monthlyOptions: ChartOptions<'line'> = {
    responsive: true,
    plugins: {
      legend: { display: false },
      title: { display: true, text: 'Rezervacije po mesecu (tekuća godina)', font: { size: 14 } }
    },
    scales: { y: { beginAtZero: true } }
  };

  ngOnInit(): void {
    this.loading = true;
    this.spaceService.getAllSpaces().subscribe(
      (spaces) => {
        this.spaces = spaces;
        const approved = spaces.filter(s => s.isApproved);

        if (approved.length === 0) {
          this.loading = false;
          this.buildCharts();
          return;
        }

        const allRez: Rezervacija[] = [];
        let loaded = 0;
        let hasError = false;

        approved.forEach(space => {
          this.reservationService.getSpaceReservations(space._id).subscribe(
            (data) => {
              if (hasError) return;
              allRez.push(...data);
              loaded++;
              if (loaded === approved.length) {
                this.reservations = allRez;
                this.buildCharts();
                this.loading = false;
              }
            },
            (err) => {
              if (hasError) return;
              hasError = true;
              console.error('Greška pri učitavanju rezervacija za prostor:', space._id, err);
              this.reservations = allRez;
              this.buildCharts();
              this.loading = false;
            }
          );
        });
      },
      (err) => {
        console.error('Greška pri učitavanju prostora:', err);
        this.loading = false;
      }
    );
  }

  buildCharts(): void {
    this.buildPopularity();
    this.buildRevenue();
    this.buildStatus();
    this.buildMonthly();
  }

  buildPopularity(): void {
    const approved = this.spaces.filter(s => s.isApproved);
    this.popularityData = {
      labels: approved.map(s => s.name),
      datasets: [{
        data: approved.map(s => s.likes),
        backgroundColor: approved.map((_, i) => this.palette(i, 0.7)),
        borderColor:     approved.map((_, i) => this.palette(i, 1)),
        borderWidth: 1.5,
        borderRadius: 6,
      }]
    };
  }

  buildRevenue(): void {
    const approved = this.spaces.filter(s => s.isApproved);
    const revenues = approved.map(space => {
      const spaceRez = this.reservations.filter(r =>
        r.spaceId === space._id && r.status === 'confirmed'
      );
      return spaceRez.reduce((sum, r) => {
        const h = (new Date(r.to).getTime() - new Date(r.from).getTime()) / 3600000;
        return sum + h * space.pricePerHour;
      }, 0);
    });

    this.revenueData = {
      labels: approved.map(s => s.name),
      datasets: [{
        data: revenues,
        backgroundColor: approved.map((_, i) => this.palette(i, 0.6)),
        borderColor:     approved.map((_, i) => this.palette(i, 1)),
        borderWidth: 1.5,
        borderRadius: 6,
      }]
    };
  }

  buildStatus(): void {
    const statuses = ['confirmed', 'pending', 'cancelled', 'no_show'];
    const labels   = ['Potvrđene', 'Na čekanju', 'Otkazane', 'Nije se pojavio'];
    const counts   = statuses.map(s => this.reservations.filter(r => r.status === s).length);

    this.statusData = {
      labels,
      datasets: [{
        data: counts,
        backgroundColor: ['#2a7a4b', '#b07020', '#b03030', '#7040a0'],
        borderWidth: 0,
      }]
    };
  }

  buildMonthly(): void {
    const year = new Date().getFullYear();
    const months = Array.from({ length: 12 }, (_, i) => i);
    const monthLabels = ['Jan','Feb','Mar','Apr','Maj','Jun','Jul','Avg','Sep','Okt','Nov','Dec'];

    const counts = months.map(m =>
      this.reservations.filter(r => {
        const d = new Date(r.from);
        return d.getFullYear() === year && d.getMonth() === m;
      }).length
    );

    this.monthlyData = {
      labels: monthLabels,
      datasets: [{
        data: counts,
        borderColor: '#1a3a6b',
        backgroundColor: 'rgba(26,58,107,0.1)',
        fill: true,
        tension: 0.4,
        pointBackgroundColor: '#1a3a6b',
        pointRadius: 4,
      }]
    };
  }

  private palette(i: number, alpha: number): string {
    const colors = [
      [200, 82, 42], [26, 58, 107], [42, 122, 75],
      [112, 64, 160], [176, 112, 32], [42, 112, 160]
    ];
    const [r, g, b] = colors[i % colors.length];
    return `rgba(${r},${g},${b},${alpha})`;
  }
}