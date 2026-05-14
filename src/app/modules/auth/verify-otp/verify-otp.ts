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

  otpForm: FormGroup;
  isLoading = false;
  email = '';

  constructor(
    private fb: FormBuilder,
    private authService: Auth,
    private router: Router,
    private route: ActivatedRoute,
    private snackBar: MatSnackBar
  ) {
    this.otpForm = this.fb.group({
      otpCode: ['', [Validators.required, Validators.minLength(6),
        Validators.maxLength(6)]]
    });
  }

  ngOnInit(): void {
    // Get email from query params passed from signup page
    this.route.queryParams.subscribe(params => {
      this.email = params['email'] || '';
    });
  }

  onSubmit(): void {
    if (this.otpForm.invalid || !this.email) return;

    this.isLoading = true;
    this.authService.verifyOtp({
      email: this.email,
      otpCode: this.otpForm.value.otpCode
    }).subscribe({
      next: () => {
        this.snackBar.open(
          'Email verified successfully! Please login.',
          'Close',
          { duration: 3000 }
        );
        this.router.navigate(['/auth/login']);
      },
      error: (err) => {
        this.isLoading = false;
        this.snackBar.open(
          err.error || 'Invalid OTP. Please try again.',
          'Close',
          { duration: 3000 }
        );
      },
      complete: () => {
        this.isLoading = false;
      }
    });
  }
}
