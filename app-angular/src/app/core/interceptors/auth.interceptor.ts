import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, switchMap, throwError } from 'rxjs';
import { TokenService } from '../services/token.service';
import { AuthService } from '../services/auth.service';

let isRefreshing = false;

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const tokenService = inject(TokenService);
  const authService = inject(AuthService);
  const router = inject(Router);

  const authReq = req.clone({
    withCredentials: true
  })

  return next(authReq).pipe(
    catchError((error: HttpErrorResponse) => {

      if (error.status === 401 && error.error?.message.includes('expired') && !isRefreshing) {

        isRefreshing = true;

        return authService.refreshToken().pipe(
          switchMap(res => {
            isRefreshing = false;
            return next(authReq);
          }),
          catchError(() => {
            isRefreshing = false;
            // authService.logout().subscribe();
            tokenService.clear();
            return throwError(() => null);
          })
        );
      }
      return throwError(() => error);
    })
  )
};
