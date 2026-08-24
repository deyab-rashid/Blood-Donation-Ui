import { Component } from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {Router, RouterModule} from '@angular/router';
import {MatSnackBar, MatSnackBarModule} from '@angular/material/snack-bar';
import {Auth} from '../../../core/services/auth';
import {MatCard, MatCardModule} from '@angular/material/card';
import {MatIcon, MatIconModule} from '@angular/material/icon';
import {MatFormField, MatInputModule} from '@angular/material/input';
import {MatProgressSpinner, MatProgressSpinnerModule} from '@angular/material/progress-spinner';
import {CommonModule} from '@angular/common';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatButtonModule} from '@angular/material/button';

@Component({
  selector: 'app-login',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule,
    MatCardModule,
    MatFormFieldModule,   // ← this covers mat-label, mat-error
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatSnackBarModule
  ],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {

  loginForm: FormGroup;
  isFormSubmitting = false;
  isPasswordHidden = true;

  constructor(
    private formBuilder: FormBuilder,
    private authenticationService: Auth,
    private applicationRouter: Router,
    private notificationSnackBar: MatSnackBar
  ) {
    this.loginForm = this.formBuilder.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  onSubmit(): void {
    if (this.loginForm.invalid) return;

    this.isFormSubmitting = true;
    this.authenticationService.login(this.loginForm.value).subscribe({
      next: (authenticationResponse: any) => {
        this.authenticationService.saveToken(
          authenticationResponse.token,
          authenticationResponse.email,
          authenticationResponse.role
        );

        this.notificationSnackBar.open('Login successful!', 'Close', { duration: 3000 });

        if (authenticationResponse.role === 'ADMIN') {
          this.applicationRouter.navigate(['/admin']);
        } else {
          this.applicationRouter.navigate(['/profile']);
        }
      },
      error: (authenticationError: any) => {
        this.isFormSubmitting = false;
        this.notificationSnackBar.open(
          authenticationError.error?.message || 'Login failed. Please try again.',
          'Close',
          { duration: 4000 }
        );
      },
      complete: () => {
        this.isFormSubmitting = false;
      }
    });
  }
}
