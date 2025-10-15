import {Injectable, inject} from '@angular/core';
import {HttpService} from '../http/http.service';
import {AuthSuccessResponse} from './auth.types';
import {FormControl, ɵValue} from '@angular/forms';
import {Router} from '@angular/router';
import {catchError, Observable, tap, throwError} from 'rxjs';

@Injectable({providedIn: 'root'})
export class AuthService {
  private http = inject(HttpService)
  private router: Router = inject(Router);

  private refreshing:boolean = false;

  login(username: ɵValue<FormControl<string | null>> | undefined, password: ɵValue<FormControl<string | null>> | undefined)  {
    return this.http.postForm<AuthSuccessResponse>("user/auth", {
      username: username,
      password: password,
      grant_type: 'password',
    })
  }

  refreshToken(): Observable<any> {
    if (this.refreshing) {
      return throwError(() => new Error('Refresh já em andamento'));
    }

    this.refreshing = true;
    const refresh_token = localStorage.getItem('refresh_token');

    if (!refresh_token) {
      this.logout();
      return throwError(() => new Error('Sem refresh token'));
    }

    return this.http.getRefresh<AuthSuccessResponse>('user/refresh').pipe(
      tap(res => {
        localStorage.setItem('access_token', res.access_token);
        this.refreshing = false;
      }),
      catchError(err => {
        this.refreshing = false;
        this.logout();
        return throwError(() => err);
      })
    );
  }

  authenticate(req: AuthSuccessResponse): void {
    localStorage.setItem("access_token", req.access_token);
    localStorage.setItem("refresh_token", req.refresh_token ? req.refresh_token : "");
    localStorage.setItem("token_type", req.token_type);
  }

  logout(): void {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    localStorage.removeItem("token_type");
    this.router.navigate(['/login']);
  }

  isAuthenticated(): boolean {
    const accessToken = localStorage.getItem('access_token');
    const refreshToken = localStorage.getItem('refresh_token');

    return !(!accessToken || !refreshToken || (this.isTokenExpired(accessToken) && this.isTokenExpired(refreshToken)));
  }

  isTokenExpired(token: string): boolean {
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      const expiry = payload.exp;
      const now = Math.floor(new Date().getTime() / 1000);
      return now >= expiry;
    } catch (e) {
      return true; // Se não conseguir decodificar, assume expirado
    }
  }
}
