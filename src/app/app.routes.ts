import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth-guard';
import {adminGuard} from './core/guards/admin-guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'auth/login',
    pathMatch: 'full'
  },
  {
    path: 'auth/login',
    loadComponent: () =>
      import('./modules/auth/login/login')
        .then(m => m.Login)
  },
  {
    path: 'auth/signup',
    loadComponent: () =>
      import('./modules/auth/signup/signup')
        .then(m => m.Signup)
  },
  {
    path: 'auth/verify-otp',
    loadComponent: () =>
      import('./modules/auth/verify-otp/verify-otp')
        .then(m => m.VerifyOtp)
  },
  {
    path: 'profile',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./modules/profile/profile-form/profile-form')
        .then(m => m.ProfileForm)
  },
  {
    path: 'request',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./modules/request/blood-request-form/blood-request-form')
        .then(m => m.BloodRequestForm)
  },
  {
    path: 'donor',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./modules/donor/donor-panel/donor-panel')
        .then(m => m.DonorPanel)
  },
  {
    path: 'notifications',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./modules/notifications/notification-center/notification-center')
        .then(m => m.NotificationCenter)
  },
  {
    path: 'history',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./modules/history/donation-history/donation-history')
        .then(m => m.DonationHistory)
  },
  {
    path: 'admin',
    canActivate: [adminGuard],
    loadComponent: () =>
      import('./modules/admin/admin-dashboard/admin-dashboard')
        .then(m => m.AdminDashboard)
  },
  {
    path: '**',
    redirectTo: 'auth/login'
  }
];
