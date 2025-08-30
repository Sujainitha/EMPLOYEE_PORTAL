import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './guards/auth.guard';

const routes: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./components/auth/login.component').then(m => m.LoginComponent)
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./components/dashboard/dashboard.component').then(m => m.DashboardComponent),
    canActivate: [AuthGuard]
  },
  {
    path: 'profile',
    loadComponent: () => import('./components/profile/profile.component').then(m => m.ProfileComponent),
    canActivate: [AuthGuard]
  },
  {
    path: 'leaves',
    loadComponent: () => import('./components/leaves/leaves.component').then(m => m.LeavesComponent),
    canActivate: [AuthGuard]
  },
  {
    path: 'payslips',
    loadComponent: () => import('./components/payslips/payslips.component').then(m => m.PayslipsComponent),
    canActivate: [AuthGuard]
  },
  {
    path: 'performance',
    loadComponent: () => import('./components/performance/performance.component').then(m => m.PerformanceComponent),
    canActivate: [AuthGuard]
  },
  {
    path: '',
    redirectTo: '/login',
    pathMatch: 'full'
  },
  {
    path: '**',
    redirectTo: '/login'
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
