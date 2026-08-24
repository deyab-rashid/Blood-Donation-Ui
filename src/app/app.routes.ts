import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth-guard';
import { adminGuard } from './core/guards/admin-guard';
import { Layout } from './shared/layout/layout';

export const routes: Routes = [
  // ==========================================
  // 1. Authentication Routes (Without Layout)
  // ==========================================
  {
    path: 'auth',
    children: [
      {
        path: 'login',
        loadComponent: () => import('./modules/auth/login/login').then(module => module.Login)
      },
      {
        path: 'signup',
        loadComponent: () => import('./modules/auth/signup/signup').then(module => module.Signup)
      },
      {
        path: 'verify-otp',
        loadComponent: () => import('./modules/auth/verify-otp/verify-otp').then(module => module.VerifyOtp)
      },
      {
        path: '',
        redirectTo: 'login',
        pathMatch: 'full'
      }
    ]
  },

  // ==========================================
  // 2. Protected Dashboard Routes (With Layout)
  // ==========================================
  {
    path: '',
    component: Layout, // Ei component er bhetorei baki shob load hobe
    // canActivate: [AuthGuard], // Jodi apnar guard thake tahole eita uncomment korben
    children: [
      {
        path: 'profile',
        loadComponent: () => import('./modules/profile/profile-form/profile-form').then(module => module.ProfileForm)
      },
      {
        path: 'requests',
        loadComponent: () => import('./modules/request/blood-request-form/blood-request-form').then(module => module.BloodRequestForm)
      },
      {
        path: 'history',
        loadComponent: () => import('./modules/history/donation-history/donation-history').then(module => module.DonationHistory)
      },
      {
        path: 'notifications',
        loadComponent: () => import('./modules/notifications/notification-center/notification-center').then(module => module.NotificationCenter)
      },

      // Admin Only Routes
      {
        path: 'admin',
        // canActivate: [AdminGuard], // Admin guard jodi thake tahole uncomment korben
        children: [
          {
            path: 'dashboard',
            loadComponent: () => import('./modules/admin/admin-dashboard/admin-dashboard').then(module => module.AdminDashboard)
          },
          {
            path: '',
            redirectTo: 'dashboard',
            pathMatch: 'full'
          }
        ]
      },

      // Default redirect after login
      {
        path: '',
        redirectTo: 'profile',
        pathMatch: 'full'
      }
    ]
  },

  // ==========================================
  // 3. Fallback Route (Jodi bhul kono URL e jay)
  // ==========================================
  {
    path: '**',
    redirectTo: 'auth/login'
  }
];
