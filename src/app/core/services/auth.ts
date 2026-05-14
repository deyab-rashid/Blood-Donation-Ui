import { Injectable } from '@angular/core';
import {environment} from '../../../environments/environment';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Auth {

  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  signup(data: { email: string; phone: string; password: string }): Observable<string> {
    return this.http.post(`${this.apiUrl}/auth/signup`, data, { responseType: 'text' });
  }

  verifyOtp(data: { email: string; otpCode: string }): Observable<string> {
    return this.http.post(`${this.apiUrl}/auth/verify-otp`, data, { responseType: 'text' });
  }

  login(data: { email: string; password: string }): Observable<any> {
    return this.http.post(`${this.apiUrl}/auth/login`, data);
  }

  saveToken(token: string, email: string, role: string): void {
    localStorage.setItem('token', token);
    localStorage.setItem('email', email);
    localStorage.setItem('role', role);
  }

  logout(): void {
    localStorage.clear();
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }

  getRole(): string {
    return localStorage.getItem('role') || '';
  }


}
