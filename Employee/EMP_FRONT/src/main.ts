import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { CommonModule } from '@angular/common';
import { importProvidersFrom } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './app/components/layout/header.component';
import { AuthService } from './app/services/auth.service';
import { HttpClientModule } from '@angular/common/http';
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  
  if (authService.isAuthenticated()) {
    return true;
  } else {
    router.navigate(['/login']);
    return false;
  }
};

const routes = [
  {
    path: 'login',
    loadComponent: () => import('./app/components/auth/login.component').then(m => m.LoginComponent)
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./app/components/dashboard/dashboard.component').then(m => m.DashboardComponent),
    canActivate: [authGuard]
  },
  {
    path: 'profile',
    loadComponent: () => import('./app/components/profile/profile.component').then(m => m.ProfileComponent),
    canActivate: [authGuard]
  },
  {
    path: 'leaves',
    loadComponent: () => import('./app/components/leaves/leaves.component').then(m => m.LeavesComponent),
    canActivate: [authGuard]
  },
  {
    path: 'payslips',
    loadComponent: () => import('./app/components/payslips/payslips.component').then(m => m.PayslipsComponent),
    canActivate: [authGuard]
  },
  /*
  {
    path: 'org-chart',
    loadComponent: () => import('./app/components/org-chart/org-chart.component').then(m => m.OrgChartComponent),
    canActivate: [authGuard]
  },
  {
    path: 'projects',
    loadComponent: () => import('./app/components/projects/projects.component').then(m => m.ProjectsComponent),
    canActivate: [authGuard]
  },
  {
    path: 'performance',
    loadComponent: () => import('./app/components/performance/performance.component').then(m => m.PerformanceComponent),
    canActivate: [authGuard]
  },
  */
  {
    path: '',
    redirectTo: '/login',
    pathMatch: "full" as const
  },
  {
    path: '**',
    redirectTo: '/login'
  }
];

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, HeaderComponent],
  template: `
    <div class="app">
      <app-header *ngIf="showHeader"></app-header>
      <main class="main-content" [class.with-header]="showHeader">
        <router-outlet></router-outlet>
      </main>
    </div>
  `,
  styles: [`
    .app {
      min-height: 100vh;
      display: flex;
      flex-direction: column;
    }

    .main-content {
      flex: 1;
      overflow-x: auto;
    }

    .main-content.with-header {
      margin-top: 0;
    }
  `]
})
export class App {
  showHeader = true;

  constructor(private authService: AuthService) {
    // Hide header on login page
    this.authService.getCurrentEmployee().subscribe(employee => {
      this.showHeader = !!employee;
    });
  }
}

bootstrapApplication(App, {
  providers: [
    provideRouter(routes),
    importProvidersFrom(HttpClientModule)
  ]
});
