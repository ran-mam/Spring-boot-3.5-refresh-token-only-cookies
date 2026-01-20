import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { TokenService } from '../services/token.service';
import { AuthService } from '../services/auth.service';
import { catchError, map, of, tap } from 'rxjs';

export const roleUserGuard: CanActivateFn = (route, state) => {
  const tokenService = inject(TokenService);
  const auhtService = inject(AuthService);
  const router = inject(Router);
  const rolesData = route.data['roles'] as string;

  return auhtService.me().pipe(
    tap(user => tokenService.setUser(user)),
    map(user => {
      if (!user.roles.includes(rolesData)) {
        router.navigate(['/admin'])
        return false;
      }
      return true;
    }),
    catchError(() => {
      // router.navigate(['/login']);
      return of(false);
    })
  )
};
