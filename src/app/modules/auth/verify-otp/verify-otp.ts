import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, RouterModule, ActivatedRoute } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { Auth } from '../../../core/services/auth';

@Component({
  selector: 'app-verify-otp',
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
  templateUrl: './verify-otp.html',
  styleUrl: './verify-otp.scss'
})
export class VerifyOtp implements OnInit {

  otpVerificationForm: FormGroup;
  isFormSubmitting = false;
  isResendingCode = false;
  registeredEmailAddress: string = '';

  constructor(
    private formBuilder: FormBuilder,
    private authenticationService: Auth,
    private applicationRouter: Router,
    private activatedRoute: ActivatedRoute,
    private notificationSnackBar: MatSnackBar
  ) {
    this.otpVerificationForm = this.formBuilder.group({
      verificationCode: ['', [Validators.required, Validators.pattern('^[0-9]{6}$')]]
    });
  }

  ngOnInit(): void {
    this.activatedRoute.queryParams.subscribe(routeParameters => {
      this.registeredEmailAddress = routeParameters['email'] || '';

      if (!this.registeredEmailAddress) {
        this.notificationSnackBar.open('Email not found. Please signup again.', 'Close', { duration: 4000 });
        this.applicationRouter.navigate(['/auth/signup']);
      }
    });
  }

  onSubmit(): void {
    if (this.otpVerificationForm.invalid) return;

    this.isFormSubmitting = true;

    const verificationPayload = {
      email: this.registeredEmailAddress,
      otpCode: this.otpVerificationForm.value.verificationCode
    };

    this.authenticationService.verifyOtp(verificationPayload).subscribe({
      next: () => {
        this.notificationSnackBar.open('Account verified successfully! You can now login.', 'Close', { duration: 4000 });
        this.applicationRouter.navigate(['/auth/login']);
      },
      error: (verificationError: any) => {
        this.isFormSubmitting = false;
        this.notificationSnackBar.open(
          verificationError.error?.message || 'Invalid verification code. Please try again.',
          'Close',
          { duration: 4000 }
        );
      },
      complete: () => {
        this.isFormSubmitting = false;
      }
    });
  }

  resendVerificationCode(): void {
    this.isResendingCode = true;

    setTimeout(() => {
      this.isResendingCode = false;
      this.notificationSnackBar.open('A new verification code has been sent to your email.', 'Close', { duration: 3000 });
    }, 1500);
  }
}
