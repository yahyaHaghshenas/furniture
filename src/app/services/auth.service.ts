import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, map, tap } from 'rxjs';
import { Address, AuthResponse, ProfileResponse, User } from '../models/user';

const STORAGE_KEY = 'furnistore_auth';

interface StoredAuth {
  token: string;
  user: User;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:3000/api/auth';

  private currentUserSubject = new BehaviorSubject<User | null>(this.readFromStorage()?.user ?? null);

  readonly currentUser$: Observable<User | null> = this.currentUserSubject.asObservable();
  readonly isLoggedIn$: Observable<boolean> = this.currentUser$.pipe(map(user => !!user));
  readonly isAdmin$: Observable<boolean> = this.currentUser$.pipe(map(user => user?.role === 'admin'));

  constructor(private http: HttpClient) { }

  private readFromStorage(): StoredAuth | null {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  }

  private persist(data: AuthResponse): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ token: data.token, user: data.user }));
    this.currentUserSubject.next(data.user);
  }

  private updateStoredUser(user: User): void {
    const stored = this.readFromStorage();
    if (!stored) {
      return;
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ token: stored.token, user }));
    this.currentUserSubject.next(user);
  }

  register(data: {
    name: string;
    email: string;
    password: string;
    phone?: string;
    address?: Address;
  }): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/register`, data)
      .pipe(tap(res => this.persist(res)));
  }

  login(email: string, password: string): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/login`, { email, password })
      .pipe(tap(res => this.persist(res)));
  }

  loginWithGoogle(credential: string): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/google`, { credential })
      .pipe(tap(res => this.persist(res)));
  }

  getProfile(): Observable<User> {
    return this.http.get<ProfileResponse>(`${this.apiUrl}/me`)
      .pipe(
        map(res => res.user),
        tap(user => this.updateStoredUser(user)),
      );
  }

  updateProfile(data: {
    name?: string;
    phone?: string;
    address?: Address;
    currentPassword?: string;
    newPassword?: string;
  }): Observable<User> {
    return this.http.put<ProfileResponse>(`${this.apiUrl}/me`, data)
      .pipe(
        map(res => res.user),
        tap(user => this.updateStoredUser(user)),
      );
  }

  logout(): void {
    localStorage.removeItem(STORAGE_KEY);
    this.currentUserSubject.next(null);
  }

  getToken(): string | null {
    return this.readFromStorage()?.token ?? null;
  }

  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }

  isAdmin(): boolean {
    return this.currentUserSubject.value?.role === 'admin';
  }
}
