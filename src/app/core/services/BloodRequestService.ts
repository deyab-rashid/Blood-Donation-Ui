import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BloodRequestModel } from '../models/BloodRequestModel';

@Injectable({
  providedIn: 'root',
})
export class BloodRequestService {

  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  createRequest(data: any): Observable<BloodRequestModel> {        // ← fix
    return this.http.post<BloodRequestModel>(
      `${this.apiUrl}/requests/create`, data);
  }

  getMyRequests(): Observable<BloodRequestModel[]> {               // ← fix
    return this.http.get<BloodRequestModel[]>(
      `${this.apiUrl}/requests/my-requests`);
  }

  searchByCode(requestCode: string): Observable<BloodRequestModel> { // ← fix
    return this.http.get<BloodRequestModel>(
      `${this.apiUrl}/requests/search/${requestCode}`);
  }

  acceptRequest(requestCode: string): Observable<BloodRequestModel> { // ← fix
    return this.http.post<BloodRequestModel>(
      `${this.apiUrl}/requests/accept/${requestCode}`, {});
  }

  updateRequest(requestId: string, data: any): Observable<BloodRequestModel> { // ← fix
    return this.http.put<BloodRequestModel>(
      `${this.apiUrl}/requests/update/${requestId}`, data);
  }

  deleteRequest(requestId: string): Observable<string> {
    return this.http.delete(
      `${this.apiUrl}/requests/delete/${requestId}`,
      { responseType: 'text' });
  }
}
