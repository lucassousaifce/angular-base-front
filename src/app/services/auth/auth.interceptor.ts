import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from './auth.service';
import { catchError, switchMap, throwError } from 'rxjs';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const accessToken = localStorage.getItem('access_token');
  const refreshToken = localStorage.getItem('refresh_token');

  let authReq = req;

  if (authReq.url.includes('user/refresh') && refreshToken) {
    authReq = req.clone({
      setHeaders: { Authorization: `Bearer ${refreshToken}` }
    });
  } else if (accessToken) {
    authReq = req.clone({
      setHeaders: { Authorization: `Bearer ${accessToken}` }
    });
  }

  return next(authReq).pipe(
    catchError(error => {
      if (error.status === 401 && accessToken && authService.isTokenExpired(accessToken)) {
        return authService.refreshToken().pipe(
          switchMap(() => {
            if (req.url.includes('user/refresh')) {
              return next(req);
            }

            const newToken = localStorage.getItem('access_token');
            const retryReq = req.clone({
              setHeaders: { Authorization: `Bearer ${newToken}` }
            });
            return next(retryReq);
          }),
          catchError(err => {
            authService.logout();
            return throwError(() => err);
          })
        );
      }

      return throwError(() => error);
    })
  );
};
