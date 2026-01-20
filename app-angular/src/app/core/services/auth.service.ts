import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { TokenService } from './token.service';
import { catchError, Observable, tap, throwError } from 'rxjs';
import { Router } from '@angular/router';
import { UserInfo } from '../../model/UserInfo';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private API = 'http://localhost:8080/api';

  constructor(
    private http: HttpClient,
    private tokenService: TokenService,
    private router: Router
  ) { }

  login(data: any) {
    return this.http.post<any>(`${this.API}/auth/login`, data, { withCredentials: true });
  }

  register(data: any) {
    return this.http.post<any>(`${this.API}/auth/register`, data);
  }

  refreshToken() {
    return this.http.post<any>(`${this.API}/auth/refresh`, {}, { withCredentials: true });
  }

  logout() {
    return this.http.post(`${this.API}/auth/logout`, {}, { withCredentials: true }).pipe(
      tap(() => {
        this.tokenService.clear();
        this.router.navigate(['/login']);
      })
    );
  }

  me(): Observable<UserInfo> {
    return this.http.get<UserInfo>(`${this.API}/me`, { withCredentials: true });
  }

}
