import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { BloodRequestModel } from '../../../core/models/BloodRequestModel';
import { BloodRequestService } from '../../../core/services/BloodRequestService';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatIcon } from '@angular/material/icon';
import { MatDivider } from '@angular/material/list';
import { MatCard } from '@angular/material/card';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { MatError, MatFormField } from '@angular/material/input';
import { MatOption, MatSelect } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';

@Component({
  selector: 'app-blood-request-form',
  imports: [
    MatIcon,
    MatDivider,
    MatCard,
    MatProgressSpinner,
    MatError,
    MatFormField,
    MatSelect,
    MatOption,
    ReactiveFormsModule,
    MatFormFieldModule
  ],
  templateUrl: './blood-request-form.html',
  styleUrl: './blood-request-form.scss',
})
export class BloodRequestForm {
  requestForm: FormGroup;
  isSubmitting = false;
  myRequests: BloodRequestModel[] = [];
  isLoadingRequests = false;

  bloodGroups = ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'];

  constructor(
    private fb: FormBuilder,
    private bloodRequestService: BloodRequestService,
    private router: Router,
    private snackBar: MatSnackBar,
  ) {
    this.requestForm = this.fb.group({
      patientName: ['', Validators.required],
      patientDetails: [''],
      reason: ['', Validators.required],
      bloodGroup: ['', Validators.required],
      bagsNeeded: [1, [Validators.required, Validators.min(1)]],
      contactNumber: ['', [Validators.required, Validators.pattern('^[0-9]{11}$')]],
      hospitalName: ['', Validators.required],
      hospitalAddress: ['', Validators.required],
    });
  }

  ngOnInit(): void {
    this.loadMyRequests();
  }

  loadMyRequests(): void {
    this.isLoadingRequests = true;
    this.bloodRequestService.getMyRequests().subscribe({
      next: (requests: BloodRequestModel[]) => {
        this.myRequests = requests;
        this.isLoadingRequests = false;
      },
      error: () => {
        this.isLoadingRequests = false;
      },
    });
  }

  onSubmit(): void {
    if (this.requestForm.invalid) return;
    this.isSubmitting = true;
    this.bloodRequestService.createRequest(this.requestForm.value).subscribe({
      next: (res: BloodRequestModel) => {
        this.snackBar.open('Blood request sent! Eligible donors have been notified.', 'Close', {
          duration: 4000,
        });
        this.requestForm.reset();
        this.requestForm.patchValue({ bagsNeeded: 1 });
        this.loadMyRequests();
      },
      error: () => {
        this.isSubmitting = false;
        this.snackBar.open('Failed to send request. Please try again.', 'Close', {
          duration: 3000,
        });
      },
      complete: () => {
        this.isSubmitting = false;
      },
    });
  }

  onDeleteRequest(requestId: string): void {
    if (confirm('Are you sure you want to delete this request?')) {
      this.bloodRequestService.deleteRequest(requestId).subscribe({
        next: () => {
          this.snackBar.open('Request deleted.', 'Close', { duration: 3000 });
          this.loadMyRequests();
        },
      });
    }
  }

  getStatusColor(status: string): string {
    switch (status) {
      case 'OPEN':
        return 'bg-blue-100 text-blue-700';
      case 'PARTIALLY_ACCEPTED':
        return 'bg-yellow-100 text-yellow-700';
      case 'FULFILLED':
        return 'bg-green-100 text-green-700';
      case 'CANCELLED':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  }
}
