import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs';
import { environment } from '../../environments/environment';
import { AuthResponse, AuthUser } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private api = `${environment.apiUrl}/auth`;
  user = signal<AuthUser | null>(this.readUser());

  login(email: string, password: string) {
    return this.http.post<AuthResponse>(`${this.api}/login`, { email, password })
      .pipe(tap(r => this.persist(r)));
  }
  register(name: string, email: string, password: string) {
    return this.http.post<AuthResponse>(`${this.api}/register`, { name, email, password })
      .pipe(tap(r => this.persist(r)));
  }
  logout() {
    localStorage.removeItem('aura_token');
    localStorage.removeItem('aura_user');
    this.user.set(null);
  }
  token(): string | null { return localStorage.getItem('aura_token'); }
  isAuthed(): boolean { return !!this.token(); }

  private persist(r: AuthResponse) {
    localStorage.setItem('aura_token', r.token);
    localStorage.setItem('aura_user', JSON.stringify(r.user));
    this.user.set(r.user);
  }
  private readUser(): AuthUser | null {
    const raw = localStorage.getItem('aura_user');
    return raw ? JSON.parse(raw) : null;
  }
}
