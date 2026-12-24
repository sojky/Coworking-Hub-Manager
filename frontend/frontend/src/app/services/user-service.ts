import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { User } from '../models/user';
import { AuthService } from './auth.service';
import { Observable } from 'rxjs';

export interface LoginResponse {
  user: User;
  token: string;
}

export interface RegisterData {
  username: string;
  password: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
}

@Injectable({
  providedIn: 'root',
})
export class UserService {
  http = inject(HttpClient);  
  auth = inject(AuthService);
  uri = 'http://localhost:4000/users';

  getAllUsers(){
    return this.http.get<User[]>(`${this.uri}/getAllUsers`)
  }

  login(data: { username: string; password: string }) {
    return this.http.post<LoginResponse>(`${this.uri}/login`, data);
  }

  requestReset(identifier: string) {
    return this.http.post<{ resetLink: string }>(`${this.uri}/forgotPassword`, {
      identifier
    });
  }

  confirmReset(token: string, newPassword: string){
    return this.http.post<{ message: string }>(`${this.uri}/resetPassword`, {
      token,
      newPassword
    });
  }

  register(data: FormData) {
    return this.http.post<LoginResponse>(`${this.uri}/register`, data);
  }

  checkCompany(maticniBroj: string) {
    return this.http.get<{ exists: boolean; company?: any; managersCount?: number }>(
      `${this.uri}/company/${encodeURIComponent(maticniBroj)}`
    );
  }

  getAuthHeader(): HttpHeaders {
    const token = this.auth.getToken();
    return new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });
  }

  updateProfile(id: string, data: FormData){
  return this.http.put<User>(`${this.uri}/update/${id}`, data, {
    headers: this.getAuthHeader()
  });
}

updateUserStatus(id: string, status: string) {
  const token = this.auth.getToken();
  return this.http.put<User>(`${this.uri}/updateStatus/${id}`, { status }, {
    headers: { Authorization: `Bearer ${token}` }
  });
}
 
adminUpdateUser(id: string, data: Partial<User>) {
  const token = this.auth.getToken();
  return this.http.put<User>(`${this.uri}/adminUpdate/${id}`, data, {
    headers: { Authorization: `Bearer ${token}` }
  });
}
 
deleteUser(id: string) {
  const token = this.auth.getToken();
  return this.http.delete<{ message: string }>(`${this.uri}/delete/${id}`, {
    headers: { Authorization: `Bearer ${token}` }
  });
}

getResetExpiry(token: string) {
  return this.http.get<{ resetPasswordExpires: string }>(`${this.uri}/reset-expiry/${token}`);
}
  
}
