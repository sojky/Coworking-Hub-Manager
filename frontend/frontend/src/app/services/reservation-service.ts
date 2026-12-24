import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { AuthService } from './auth.service';
import { Rezervacija } from '../models/reservation';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ReservationService {
  http = inject(HttpClient);
  auth = inject(AuthService);
  uri = 'http://localhost:4000/reservations';

  private getAuthHeader(): HttpHeaders {
    const token = this.auth.getToken();
    return new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });
  }

  createReservation(payload: Rezervacija) {
    return this.http.post<Rezervacija>(`${this.uri}/create`, payload, {
      headers: this.getAuthHeader()
    });
  }
  getMemberResevations(id: string) {
    return this.http.get<Rezervacija[]>(`${this.uri}/getMemberReservation/${id}`);
  }

  updateReservation(rez: Rezervacija) {
    return this.http.put<number>(`${this.uri}/updateReservation`, rez);
  }

  getSpaceReservations(spaceId: string) {
    return this.http.get<Rezervacija[]>(`${this.uri}/getSpaceReservations/${spaceId}`);
  }

  confirmOrNoShow(reservationId: string, action: 'confirmed' | 'no_show') {
    return this.http.put<{
      reservation: Rezervacija;
      banned: boolean;
      penaltyCount: number;
      penaltyLimit: number;
      message: string;
    }>(
      `${this.uri}/confirmOrNoShow`,
      { reservationId, action },
      { headers: this.getAuthHeader() }
    );
  }

  getManagerReservations() {
    return this.http.get<Rezervacija[]>(`${this.uri}/getManagerReservations`, {
      headers: this.getAuthHeader()
    });
  }

  isMemberBanned(memberId: string, spaceId: string) {
    return this.http.get<{ isBanned: boolean; penaltyCount: number; penaltyLimit: number }>(
      `${this.uri}/isBanned/${memberId}/${spaceId}`,
      { headers: this.getAuthHeader() }
    );
  }

  moveReservation(reservationId: string, from: string, to: string) {
    return this.http.put<Rezervacija>(`${this.uri}/move`,
      { reservationId, from, to },
      { headers: this.getAuthHeader() }
    );
  }
}