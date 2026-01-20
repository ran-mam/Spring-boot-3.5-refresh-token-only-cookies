import { NgIf } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { TokenService } from '../../core/services/token.service';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-admin',
  imports: [NgIf],
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.scss'
})
export class AdminComponent implements OnInit {
  message = '';
  username = '';
  isAdmin = false;

  constructor(
    private http: HttpClient,
    private tokenService: TokenService,
    private router: Router,
    private authService: AuthService
  ) {
    // this.username = this.tokenService.getUsername() || '';
    this.isAdmin = this.tokenService.hasRole('ROLE_ADMIN');

    this.http.get('http://localhost:8080/api/user/profile', { responseType: 'text', withCredentials: true })
      .subscribe(res => this.message = res);
  }

  ngOnInit(): void {
    console.log(document)
  }

  admin() {
    this.http.get('http://localhost:8080/api/admin/dashboard', { responseType: 'text', withCredentials: true })
      .subscribe(res => this.message = res);
  }

  logout() {
    this.authService.logout().subscribe();
  }
}
