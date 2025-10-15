import {inject, Injectable} from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import {AuthService} from '../services/auth/auth.service';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {
  auth: AuthService = inject(AuthService);

  constructor(private router: Router) {}

  canActivate(): boolean {
    const loggedIn = this.auth.isAuthenticated()

    if (! loggedIn)
      this.router.navigate(['/login']);

    return loggedIn;
  }

}
