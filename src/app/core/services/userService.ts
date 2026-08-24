import { Injectable } from '@angular/core';
import {environment} from '../../../environments/environment';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import { UserModel } from '../models/userModel';

@Injectable({
  providedIn: 'root',
})
export class UserService {

  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getProfile(): Observable<UserModel> {        // ← return UserModel not User
    return this.http.get<UserModel>(`${this.apiUrl}/user/profile`);
  }

  updateProfile(data: any): Observable<UserModel> {   // ← return UserModel
    return this.http.put<UserModel>(`${this.apiUrl}/user/profile`, data);
  }

  deleteAccount(): Observable<string> {
    return this.http.delete(`${this.apiUrl}/user/delete`, { responseType: 'text' });
  }

  checkEligibility(): Observable<boolean> {
    return this.http.get<boolean>(`${this.apiUrl}/user/eligibility`);
  }

}
