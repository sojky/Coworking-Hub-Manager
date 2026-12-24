import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { AuthService } from './auth.service';
import { Space } from '../models/spaces';

@Injectable({
  providedIn: 'root',
})
export class SpaceService {
  http = inject(HttpClient);
  auth = inject(AuthService);
  uri = 'http://localhost:4000/space';

  private getAuthHeader(): HttpHeaders {
    const token = this.auth.getToken() ?? '';
    return new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });
  }

  getSpace(id: string) {
    return this.http.get<Space>(`${this.uri}/getSpace/${id}`);
  }

  getTop5() {
    return this.http.get<Space[]>(`${this.uri}/getTop5`);
  }

  getAllSpaces() {
    return this.http.get<Space[]>(`${this.uri}/getAllSpaces`);
  }

  createSpace(payload: any) {
    return this.http.post<any>(`${this.uri}/create`, payload, {
      headers: this.getAuthHeader()
    });
  }

  updateSpace(id: string, payload: any) {
    return this.http.put<any>(`${this.uri}/update/${id}`, payload, {
      headers: this.getAuthHeader()
    });
  }

  getManagerSpaces() {
    return this.http.get<any[]>(`${this.uri}/mySpaces`, {
      headers: this.getAuthHeader()
    });
  }

  approveSpace(id: string) {
    return this.http.put<any>(`${this.uri}/approve/${id}`, {}, {
      headers: this.getAuthHeader()
    });
  }

  deleteSpace(id: string) {
    return this.http.delete<{ message: string }>(`${this.uri}/delete/${id}`, {
      headers: this.getAuthHeader()
    });
  }
}