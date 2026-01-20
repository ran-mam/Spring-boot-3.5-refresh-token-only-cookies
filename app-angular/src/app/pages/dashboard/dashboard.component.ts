import { NgIf } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { TokenService } from '../../core/services/token.service';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-dashboard',
  imports: [RouterLink,NgIf],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit{


  constructor(
    public token :TokenService,
    private router : Router,
    private auth : AuthService
  ) {}

  ngOnInit(): void {
    
  }

  logout() {
    this.auth.logout().subscribe({
      next : () => {

      },error : (err) => {
        console.log(err)
      }
    });
  }
}
