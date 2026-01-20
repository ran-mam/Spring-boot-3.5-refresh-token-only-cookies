import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { TokenService } from '../../core/services/token.service';
import { Router } from '@angular/router';
import { NgIf } from '@angular/common';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-user',
  imports: [NgIf],
  templateUrl: './user.component.html',
  styleUrl: './user.component.scss'
})
export class UserComponent {
  message = '';
  username = '';
  isAdmin = false;

  constructor(
    private http: HttpClient,
    private tokenService: TokenService,
    private router: Router,
    private authService : AuthService
  ) {
    // this.username = this.tokenService.getUser$().;
    this.isAdmin = this.tokenService.hasRole('ADMIN');

    this.http.get('http://localhost:8080/api/user/profile', { responseType: 'text' , withCredentials : true})
      .subscribe(res => this.message = res);
  }

  admin() {
    this.http.get('http://localhost:8080/api/admin/dashboard', { responseType: 'text' , withCredentials : true})
      .subscribe(res => this.message = res);
  }

  logout() {
    this.authService.logout().subscribe();
  }
}
