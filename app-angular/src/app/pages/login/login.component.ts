import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../core/services/auth.service';
import { Router } from '@angular/router';
import { TokenService } from '../../core/services/token.service';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  username = '';
  password = '';

  constructor(
    private auth: AuthService,
    private token: TokenService,
    private router: Router
  ) { }

  login() {
    this.auth.login({ username: this.username, password: this.password })
      .subscribe({
        next: () => {
          
          this.auth.me().subscribe({
            next: (user) => {
              this.token.setUser(user);
              // this.token.saveTokenToLocalstorage(res.accessToken)
              this.router.navigate(['/dashboard'])
            }, error: (err) => {
              console.log(err)
            }
          })
        }, error: (err) => {
          console.log(err)
        }
      })
  }
}
