import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <header class="header">
      <div class="header-content">
        <div class="logo-section">
          <img src="https://sapinsider.org/wp-content/uploads/2022/01/Kaar-Logo-1536x1536-1.png" alt="Kaar Technologies" class="logo">
          <span class="company-name">KAAR TECHNOLOGIES</span>
        </div>
        
        <nav class="nav-menu">
          <a routerLink="/dashboard" routerLinkActive="active"><i class="fas fa-tachometer-alt"></i>📊 Dashboard</a>
          <a routerLink="/profile" routerLinkActive="active"><i class="fas fa-user"></i>👤 Profile</a>
          <a routerLink="/leaves" routerLinkActive="active"><i class="fas fa-leaf"></i> Leaves</a>
          <a routerLink="/payslips" routerLinkActive="active"><i class="fas fa-file-invoice-dollar"></i>📋 Payslips</a>
          
        </nav>
        
         
        
      </div>
    </header>
  `,
  styles: [`
    .header {
      background-color: #490402; /* Light maroon */
      color: white;
      padding: 1rem 2rem;
      box-shadow: 0 2px 10px rgba(0,0,0,0.1);
    }

    .header-content {
      display: flex;
      justify-content: space-between;
      align-items: center;
      max-width: 1200px;
      margin: 0 auto;
    }

    .logo-section {
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    .logo {
      height: 40px;
      width: 40px; /* Adjusted for circular format */
      border-radius: 50%; /* Circular logo */
      background: white; /* White background */
      padding: 5px; /* Padding for circular effect */
    }

    .company-name {
      font-size: 1.2rem;
      font-weight: bold;
    }

    .nav-menu {
      display: flex;
      gap: 2rem;
    }

    .nav-menu a {
      color: white;
      text-decoration: none;
      padding: 0.5rem 1rem;
      border-radius: 4px;
      transition: background-color 0.3s;
    }

    .nav-menu a:hover,
    .nav-menu a.active {
      background-color: rgba(255,255,255,0.2);
    }

    .logout-btn {
      background: rgba(255,255,255,0.2);
      color: white;
      border: 1px solid rgba(255,255,255,0.3);
      padding: 0.5rem 1rem;
      border-radius: 4px;
      cursor: pointer;
      transition: background-color 0.3s;
    }

    .logout-btn:hover {
      background: rgba(255,255,255,0.3);
    }
  `]
})
export class HeaderComponent {
  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
