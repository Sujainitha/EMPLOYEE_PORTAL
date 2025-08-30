import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="login-container">
      <div class="login-card fade-in">
        <div class="login-header">
          <div class="company-logo">
            <img src="https://sapinsider.org/wp-content/uploads/2022/01/Kaar-Logo-1536x1536-1.png" alt="Kaar Technologies Logo" class="kaar-logo" />
          </div>
          <h1>KAAR TECHNOLOGIES</h1>
          <p class="vendor-portal">EMPLOYEE PORTAL</p>
          <p class="welcome-text">Welcome back! Please sign in to your account.</p>
        </div>
        
        <form (ngSubmit)="onSubmit()" class="login-form">
          <div class="form-group">
            <label for="employeeId"><span class="icon user-icon"></span> Username</label>
            <input
              type="text"
              id="employeeId"
              [(ngModel)]="employeeId"
              name="employeeId"
              placeholder="Enter your username"
              [class.error]="error"
              required
            />
          </div>
          
          <div class="form-group">
            <label for="password"><span class="icon lock-icon"></span> Password</label>
            <input
              type="password"
              id="password"
              [(ngModel)]="password"
              name="password"
              placeholder="Enter your password"
              [class.error]="error"
              required
            />
          </div>
          
          <button type="submit" class="btn btn-primary login-btn" [disabled]="isLoading">
            <span *ngIf="isLoading" class="loading-spinner"></span>
            {{ isLoading ? 'Signing in...' : 'Sign In' }}
          </button>
          
          <div *ngIf="error" class="error-message">
            {{ error }}
          </div>
        </form>
      </div>
    </div>
  `,
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  employeeId = '';
  password = '';
  isLoading = false;
  error = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  onSubmit(): void {
    if (!this.employeeId || !this.password) {
      this.error = 'Please enter both Employee ID and password';
      return;
    }

    this.isLoading = true;
    this.error = '';

    this.authService.login(this.employeeId, this.password).subscribe({
      next: (success) => {
        this.isLoading = false;
        if (success) {
          // Redirect to previous URL or dashboard
          const redirectUrl = this.router.getCurrentNavigation()?.extras.state?.['redirectUrl'] || '/dashboard';
          this.router.navigate([redirectUrl]);
        } else {
          this.error = 'Invalid Employee ID or password. Please check and try again.';
        }
      },
      error: () => {
        this.isLoading = false;
        this.error = 'Login failed. Please try again.';
      }
    });
  }
}
