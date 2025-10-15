import { Routes } from '@angular/router';
import {HomePage} from './pages/home/home.component';
import {LoginPage} from './pages/login/login';
import {AuthGuard} from './guards/auth-guard.component';
import {NotFoundComponent} from './pages/error/not-found';

export const routes: Routes = [
  {path: 'login', component: LoginPage, title:"login"},

  {path: '', component: HomePage, title:"home", canActivate: [AuthGuard]},

  {path: '**', component: NotFoundComponent, title:"404", canActivate: [AuthGuard]},
];
