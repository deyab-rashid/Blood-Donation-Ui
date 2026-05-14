import { Injectable } from '@angular/core';
import {environment} from '../../../environments/environment';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Notification {

  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getMyNotifications(): Observable<Notification[]> {
    return this.http.get<Notification[]>(`${this.apiUrl}/notifications`);
  }

  markAllRead(): Observable<string> {
    return this.http.put(`${this.apiUrl}/notifications/mark-read`, {}, { responseType: 'text' });
  }

}
