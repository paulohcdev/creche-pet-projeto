import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { tap, catchError } from 'rxjs/operators';
import { Tutor } from './tutor.service';

export interface AuthCredentials {
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  tutor: Tutor;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly tokenKey = 'creche_front_token';
  private readonly tutorKey = 'creche_front_tutor';

  constructor(private http: HttpClient) {}

  login(credentials: AuthCredentials): Observable<AuthResponse> {
    return this.http.post<AuthResponse>('http://localhost:8080/api/auth/login', credentials).pipe(
      tap(response => {
        this.saveToken(response.token);
        this.saveTutor(response.tutor);
      }),
      catchError(error => {
        console.error('Login failed', error);
        return of(null as any);
      })
    );
  }

  logout(): void {
    localStorage.removeItem(this.tokenKey);
    localStorage.removeItem(this.tutorKey);
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  getTutor(): Tutor | null {
    const tutorJson = localStorage.getItem(this.tutorKey);
    return tutorJson ? JSON.parse(tutorJson) : null;
  }

  isLoggedIn(): boolean {
    return this.getToken() !== null;
  }

  private saveToken(token: string): void {
    localStorage.setItem(this.tokenKey, token);
  }

  private saveTutor(tutor: Tutor): void {
    localStorage.setItem(this.tutorKey, JSON.stringify(tutor));
  }
}