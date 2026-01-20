import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { TokenService } from '../services/token.service';
import { catchError, map, of, tap } from 'rxjs';

export const noAuthGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  const tokenService = inject(TokenService);

  return authService.me().pipe(
    tap(user => tokenService.setUser(user)),
    map((user) => {
      if (!user) return true;
      if(user.roles.includes('ROLE_ADMIN')){
        router.navigate(['/admin'])
      } else {
        router.navigate(['/dashboard'])
      }
      return false;
    }),
    catchError(() => of(true))
  )
};
