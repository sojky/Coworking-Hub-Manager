import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { User } from '../models/user';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private jwtToken: string | null = null;
  private currentUser = new BehaviorSubject<User | null>(null);
  public currentUser$ = this.currentUser.asObservable();

  constructor() {
    const token = localStorage.getItem('jwtToken');
    if (token) {
      this.jwtToken = token;
    }
  }

  setToken(token: string): void {
    this.jwtToken = token;
    localStorage.setItem('jwtToken', token);
  }

  getToken(): string | null {
    return this.jwtToken;
  }

  setCurrentUser(user: User): void {
    this.currentUser.next(user);
    localStorage.setItem('currentUser', JSON.stringify(user));
  }

  getCurrentUser(): User | null {
    if (!this.currentUser.value) {
      const user = localStorage.getItem('currentUser');
      if (user) {
        this.currentUser.next(JSON.parse(user));
      }
    }
    return this.currentUser.value;
  }

  logout(): void {
    this.jwtToken = null;
    this.currentUser.next(null);
    localStorage.removeItem('jwtToken');
    localStorage.removeItem('currentUser');
  }

  isLoggedIn(): boolean {
    return this.jwtToken !== null;
  }

  updateCurrentUser(user: User): void {
  this.currentUser.next(user);
  localStorage.setItem('currentUser', JSON.stringify(user));
}
}
