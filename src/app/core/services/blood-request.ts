import { Injectable } from '@angular/core';
import {environment} from '../../../environments/environment';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class BloodRequest {

  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  createRequest(data: any): Observable<BloodRequest> {
    return this.http.post<BloodRequest>(`${this.apiUrl}/requests/create`, data);
  }

  getMyRequests(): Observable<BloodRequest[]> {
    return this.http.get<BloodRequest[]>(`${this.apiUrl}/requests/my-requests`);
  }

  searchByCode(requestCode: string): Observable<BloodRequest> {
    return this.http.get<BloodRequest>(`${this.apiUrl}/requests/search/${requestCode}`);
  }

  acceptRequest(requestCode: string): Observable<BloodRequest> {
    return this.http.post<BloodRequest>(`${this.apiUrl}/requests/accept/${requestCode}`, {});
  }

  updateRequest(requestId: string, data: any): Observable<BloodRequest> {
    return this.http.put<BloodRequest>(`${this.apiUrl}/requests/update/${requestId}`, data);
  }

  deleteRequest(requestId: string): Observable<string> {
    return this.http.delete(`${this.apiUrl}/requests/delete/${requestId}`, { responseType: 'text' });
  }


}
