import { Injectable } from '@angular/core';
import {environment} from '../../../environments/environment';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import { UserNotification } from '../models/UserNotification';

@Injectable({
  providedIn: 'root',
})
export class NotificationService {

  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getMyNotifications(): Observable<UserNotification[]> {
    return this.http.get<UserNotification[]>(`${this.apiUrl}/notifications`);
  }

  markAllRead(): Observable<string> {
    return this.http.put(
      `${this.apiUrl}/notifications/mark-read`,
      {},
      { responseType: 'text' }
    );
  }

}
