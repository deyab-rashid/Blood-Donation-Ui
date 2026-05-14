import { Injectable } from '@angular/core';
import {environment} from '../../../environments/environment';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Donation {

  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getMyDonations(): Observable<Donation[]> {
    return this.http.get<Donation[]>(`${this.apiUrl}/donations/my-history`);
  }

  sendThanks(requestId: string, donorId: string): Observable<string> {
    return this.http.post(
      `${this.apiUrl}/donations/thanks/${requestId}/${donorId}`,
      {},
      {responseType: 'text'}
    );
  }
}
