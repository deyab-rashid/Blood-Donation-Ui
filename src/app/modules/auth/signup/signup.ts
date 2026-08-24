import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import {Auth} from '../../../core/services/auth';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatSnackBarModule
  ],
  templateUrl: './signup.html',
  styleUrl: './signup.scss'
})
export class Signup {

  signupForm: FormGroup;
  isFormSubmitting = false;
  isPasswordHidden = true;

  constructor(
    private formBuilder: FormBuilder,
    private authenticationService: Auth,
    private applicationRouter: Router,
    private notificationSnackBar: MatSnackBar
  ) {
    this.signupForm = this.formBuilder.group({
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern('^[0-9]{11}$')]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  onSubmit(): void {
    if (this.signupForm.invalid) return;

    this.isFormSubmitting = true;
    this.authenticationService.signup(this.signupForm.value).subscribe({
      next: () => {
        this.notificationSnackBar.open(
          'Account created! Please check your email for the OTP.',
          'Close',
          { duration: 4000 }
        );
        this.applicationRouter.navigate(['/auth/verify-otp'], {
          queryParams: { email: this.signupForm.value.email }
        });
      },
      error: (authenticationError: any) => {
        this.isFormSubmitting = false;
        this.notificationSnackBar.open(
          authenticationError.error || 'Signup failed. Please check your details and try again.',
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
