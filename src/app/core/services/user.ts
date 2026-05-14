import { Injectable } from '@angular/core';
import {environment} from '../../../environments/environment';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class User {

  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getProfile(): Observable<User> {
    return this.http.get<User>(`${this.apiUrl}/user/profile`);
  }

  updateProfile(data: any): Observable<User> {
    return this.http.put<User>(`${this.apiUrl}/user/profile`, data);
  }

  deleteAccount(): Observable<string> {
    return this.http.delete(`${this.apiUrl}/user/delete`, { responseType: 'text' });
  }

  checkEligibility(): Observable<boolean> {
    return this.http.get<boolean>(`${this.apiUrl}/user/eligibility`);
  }

}
