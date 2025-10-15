import { Component, signal, inject } from '@angular/core';
import { environment } from '../environments/environment';
import {RouterLink, RouterOutlet} from '@angular/router';
import {AuthService} from './services/auth/auth.service';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    RouterLink
  ],
  providers: [AuthService],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App {
  protected auth = inject(AuthService);
  protected readonly title = signal(environment.appName);
}
