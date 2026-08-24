import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatToolbarModule } from '@angular/material/toolbar';
import { UserService } from '../../../core/services/userService';
import { Auth } from '../../../core/services/auth';
import { UserModel } from '../../../core/models/userModel';
import { MatDivider } from '@angular/material/list';

@Component({
  selector: 'app-profile-form',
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
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatProgressSpinnerModule,
    MatSnackBarModule,
    MatToolbarModule,
    MatDivider,
  ],
  templateUrl: './profile-form.html',
  styleUrl: './profile-form.scss',
})
export class ProfileForm implements OnInit {
  profileDetailsFormGroup: FormGroup;
  isFormSubmitting: boolean = false;
  userRegisteredEmailAddress: string = '';

  // Notun variable jeta backend theke eligibility track korbe
  isUserEligibleToDonate: boolean = false;

  constructor(
    private formBuilder: FormBuilder,
    private userProfileService: UserService,
    private notificationSnackBar: MatSnackBar
  ) {
    this.profileDetailsFormGroup = this.formBuilder.group({
      fullName: ['', [Validators.required]],
      phoneNumber: ['', [Validators.required, Validators.pattern('^[0-9]{11}$')]],
      bloodGroup: ['', [Validators.required]],
      bodyWeight: ['', [Validators.required, Validators.min(30)]],
      dateOfBirth: ['', [Validators.required]],
      nationalIdentityNumber: [''],
      lastDonationDate: [''],
      residentialAddress: ['', [Validators.required]]
    });
  }

  ngOnInit(): void {
    this.userRegisteredEmailAddress = localStorage.getItem('email') || 'hero@example.com';
    this.fetchCurrentUserProfileData();
    this.fetchUserEligibilityStatus(); // Page load holei API call hobe
  }

  // Notun method jeta backend theke eligibility check korbe
  fetchUserEligibilityStatus(): void {
    this.userProfileService.checkEligibility().subscribe({
      next: (eligibilityResponse: boolean) => {
        this.isUserEligibleToDonate = eligibilityResponse;
      },
      error: () => {
        this.isUserEligibleToDonate = false;
      }
    });
  }

  fetchCurrentUserProfileData(): void {
    this.userProfileService.getProfile().subscribe({
      next: (userProfileResponse: any) => {
        if (userProfileResponse) {
          this.profileDetailsFormGroup.patchValue({
            fullName: userProfileResponse.name,
            phoneNumber: userProfileResponse.phone,
            bloodGroup: userProfileResponse.bloodGroup,
            bodyWeight: userProfileResponse.weight,
            dateOfBirth: userProfileResponse.dateOfBirth,
            nationalIdentityNumber: userProfileResponse.nidOrPassport,
            lastDonationDate: userProfileResponse.lastDonationDate,
            residentialAddress: userProfileResponse.address
          });
        }
      },
      error: (fetchProfileError: any) => {
        console.warn('Profile record initialization status:', fetchProfileError.error?.message || 'Empty entity');
      }
    });
  }

  onFormSubmit(): void {
    if (this.profileDetailsFormGroup.invalid) return;

    this.isFormSubmitting = true;

    const profileUpdatePayload = {
      name: this.profileDetailsFormGroup.value.fullName,
      address: this.profileDetailsFormGroup.value.residentialAddress,
      dateOfBirth: this.profileDetailsFormGroup.value.dateOfBirth,
      nidOrPassport: this.profileDetailsFormGroup.value.nationalIdentityNumber,
      phone: this.profileDetailsFormGroup.value.phoneNumber,
      bloodGroup: this.profileDetailsFormGroup.value.bloodGroup,
      weight: this.profileDetailsFormGroup.value.bodyWeight,
      lastDonationDate: this.profileDetailsFormGroup.value.lastDonationDate
    };

    this.userProfileService.updateProfile(profileUpdatePayload).subscribe({
      next: () => {
        this.notificationSnackBar.open('Your profile configurations updated successfully!', 'Close', { duration: 3000 });
        this.fetchUserEligibilityStatus(); // Form save hole abar notun kore status check korbe
      },
      error: (updateError: any) => {
        this.isFormSubmitting = false;
        this.notificationSnackBar.open(
          updateError.error?.message || 'Failed to update profile details.',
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
