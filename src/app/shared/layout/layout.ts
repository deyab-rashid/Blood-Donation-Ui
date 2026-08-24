import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule, NavigationEnd } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatBadgeModule } from '@angular/material/badge';
import { MatMenuModule } from '@angular/material/menu';
import { MatDividerModule } from '@angular/material/divider';
import { Auth } from '../../core/services/auth';
import { filter } from 'rxjs/operators';
import { NotificationService } from '../../core/services/NotificationService'
import { UserNotification } from '../../core/models/UserNotification';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatToolbarModule,
    MatSidenavModule,
    MatListModule,
    MatIconModule,
    MatButtonModule,
    MatBadgeModule,
    MatMenuModule,
    MatDividerModule
  ],
  templateUrl: './layout.html',
  styleUrl: './layout.scss'
})
export class Layout {

  isSidebarOpened: boolean = true;
  userRoleType: string = '';

  constructor(
    private applicationRouter: Router,
    private authenticationService: Auth
  ) {
    this.userRoleType = this.authenticationService.getRole();
  }

  toggleSideNavigationPanel(): void {
    this.isSidebarOpened = !this.isSidebarOpened;
  }

  logoutUserAccount(): void {
    this.authenticationService.logout();
    this.applicationRouter.navigate(['/auth/login']);
  }
}
