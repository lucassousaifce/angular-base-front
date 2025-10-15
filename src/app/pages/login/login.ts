import {Component, HostListener, inject, input} from '@angular/core';
import {AuthService} from '../../services/auth/auth.service';
import {FormControl, FormGroup, FormsModule, ReactiveFormsModule} from '@angular/forms';
import {ApiErrorResponse, ApiValidationError} from '../../services/http/http.types';
import {AuthSuccessResponse} from '../../services/auth/auth.types';
import {HttpErrorResponse} from '@angular/common/http';
import {FormService} from '../../services/form/form.service';
import {ErrorMessagesComponent} from '../../components/error-messages.component';
import {Router} from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.html',
  styleUrls: ['./login.css'],
  imports: [
    FormsModule,
    ReactiveFormsModule,
    ErrorMessagesComponent
  ]
})

export class LoginPage {
  auth = inject(AuthService);
  form: FormService = inject(FormService);
  router: Router = inject(Router);

  loginForm = new FormGroup({
    username: new FormControl(''),
    password: new FormControl(''),
  })

  onSubmit(event: PointerEvent): void {
    event.preventDefault();
    const data = this.loginForm.value;

    if (!data.password) {
      this.form.applyErrorToField(this.loginForm, 'password', 'Este campo é obrigatório')
    }

    if (!data.username) {
      this.form.applyErrorToField(this.loginForm, 'username', 'Este campo é obrigatório')
    }

    this.auth.login(data.username, data.password).subscribe({
      next: (res: AuthSuccessResponse) => {
        this.auth.authenticate(res);
        this.router.navigate(['/']);
      },
      error: (err: HttpErrorResponse) => {
        const validationError = err.error as ApiErrorResponse;
        this.form.applyApiValidationErrorsToForm(this.loginForm, validationError);
      }
    });
  }
}
