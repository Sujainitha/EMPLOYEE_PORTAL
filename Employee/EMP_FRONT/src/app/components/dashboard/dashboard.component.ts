import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { SapService } from '../../services/sap.service';
import { AuthService } from '../../services/auth.service';
import { interval } from 'rxjs';
import { takeWhile } from 'rxjs/operators';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="dashboard fade-in">
      <div class="dashboard-header">
        <h1>Welcome back, {{ currentEmployee?.name }}!</h1>
        <p class="date">{{ today | date:'fullDate' }}</p>
        <button (click)="logout()" class="logout-btn" style="position: absolute; top: 20px; right: 20px; padding: 8px 16px; background: #f44336; color: white; border: none; border-radius: 4px; cursor: pointer;">Logout</button>
      </div>

      <div class="grid grid-cols-3 stats-grid">
        <div class="stat-card card shadow-hover">
          <div class="stat-icon employee-icon">👥</div>
          <div class="stat-content">
            <div class="stat-value">{{ dashboardStats?.totalEmployees }}</div>
            <div class="stat-label">Total Employees</div>
          </div>
        </div>

        <div class="stat-card card shadow-hover">
          <div class="stat-icon project-icon">📊</div>
          <div class="stat-content">
            <div class="stat-value">{{ dashboardStats?.activeProjects }}</div>
            <div class="stat-label">Active Projects</div>
          </div>
        </div>
      </div>

      <div class="grid grid-cols-3 main-content">
        <div class="card quick-actions-card">
          <div class="card-header">
            <h2>Quick Actions</h2>
          </div>
          <div class="quick-actions">
            <a routerLink="/leaves" class="quick-action">
              <div class="action-icon">📝</div>
              <div class="action-text">Apply for Leave</div>
            </a>
            <a routerLink="/payslips" class="quick-action">
              <div class="action-icon">💰</div>
              <div class="action-text">View Payslips</div>
            </a>
            <a routerLink="/profile" class="quick-action">
              <div class="action-icon">👤</div>
              <div class="action-text">Update Profile</div>
            </a>
           
          </div>
        </div>
      </div>

      <div class="grid grid-cols-2 bottom-section">
        <div class="card announcements-card">
          <div class="card-header">
            <h2>Company Announcements</h2>
          </div>
          <div class="announcements-list">
            <div class="announcement-item">
              <div class="announcement-date">Dec 12, 2025</div>
              <div class="announcement-title">Holiday Schedule 2025</div>
              <div class="announcement-excerpt">The official holiday calendar for 2025 has been published...</div>
            </div>
            <div class="announcement-item">
              <div class="announcement-date">Dec 10, 2025</div>
              <div class="announcement-title">Office Renovation Update</div>
              <div class="announcement-excerpt">Phase 2 of the office renovation will begin next month...</div>
            </div>
            <div class="announcement-item">
              <div class="announcement-date">Dec 8, 2025</div>
              <div class="announcement-title">New Employee Benefits</div>
              <div class="announcement-excerpt">We're excited to announce enhanced healthcare coverage...</div>
            </div>
          </div>
        </div>

        <div class="card team-overview-card" *ngIf="showTeam">
          <div class="card-header">
            <h2>My Team</h2>
            <button (click)="toggleView()" class="btn btn-secondary btn-sm">Org Chart</button>
          </div>
          <div class="team-members">
            <div class="team-member">
              <img src="https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=400" alt="Manager" class="member-avatar">
              <div class="member-info">
                <div class="member-name">Emily Davis</div>
                <div class="member-role">VP Engineering</div>
              </div>
              <div class="member-status online">●</div>
            </div>
            <div class="team-member">
              <img src="https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=400" alt="Colleague" class="member-avatar">
              <div class="member-info">
                <div class="member-name">Michael Chen</div>
                <div class="member-role">Marketing Manager</div>
              </div>
              <div class="member-status away">●</div>
            </div>
          </div>
        </div>

        <div class="card performance-charts-card" *ngIf="!showTeam">
          <div class="card-header">
            <h2>Performance Charts</h2>
            <button (click)="toggleView()" class="btn btn-secondary btn-sm">My Team</button>
          </div>
          <div class="performance-dashboard">
            <div class="chart-tile">
              <h3>Attendance</h3>
              <div class="chart-placeholder">
                <div class="attendance-stats">
                  <div class="stat-item">
                    <span class="stat-label">Present</span>
                    <span class="stat-value">85%</span>
                  </div>
                  <div class="stat-item">
                    <span class="stat-label">Absent</span>
                    <span class="stat-value">10%</span>
                  </div>
                  <div class="stat-item">
                    <span class="stat-label">Late</span>
                    <span class="stat-value">5%</span>
                  </div>
                </div>
              </div>
            </div>
            <div class="chart-tile">
              <h3>Performance Goals</h3>
              <div class="chart-placeholder">
                <div class="performance-stats">
                  <div class="goal-item">
                    <span class="goal-label">Q1</span>
                    <div class="progress-bar">
                      <div class="progress-fill" style="width: 75%"></div>
                    </div>
                    <span class="goal-value">75%</span>
                  </div>
                  <div class="goal-item">
                    <span class="goal-label">Q2</span>
                    <div class="progress-bar">
                      <div class="progress-fill" style="width: 82%"></div>
                    </div>
                    <span class="goal-value">82%</span>
                  </div>
                  <div class="goal-item">
                    <span class="goal-label">Q3</span>
                    <div class="progress-bar">
                      <div class="progress-fill" style="width: 88%"></div>
                    </div>
                    <span class="goal-value">88%</span>
                  </div>
                  <div class="goal-item">
                    <span class="goal-label">Q4</span>
                    <div class="progress-bar">
                      <div class="progress-fill" style="width: 91%"></div>
                    </div>
                    <span class="goal-value">91%</span>
                  </div>
                </div>
              </div>
            </div>
            <div class="chart-tile">
              <h3>Team Metrics</h3>
              <div class="chart-placeholder">
                <p>Team performance metrics will be displayed here</p>
              </div>
            </div>
            <div class="chart-tile">
              <h3>Project Status</h3>
              <div class="chart-placeholder">
                <p>Project completion status will be displayed here</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .dashboard {
      padding: 24px;
      max-width: 1400px;
      margin: 0 auto;
    }

    .dashboard-header {
      margin-bottom: 24px;
    }

    .dashboard-header h1 {
      font-size: 32px;
      font-weight: 600;
      color: var(--neutral-700);
      margin-bottom: 4px;
    }

    .date {
      color: var(--neutral-500);
      font-size: 16px;
    }

    .stats-grid {
      margin-bottom: 32px;
    }

    .stat-card {
      display: flex;
      align-items: center;
      gap: 16px;
      padding: 24px;
      cursor: pointer;
    }

    .stat-icon {
      font-size: 32px;
      width: 56px;
      height: 56px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 12px;
    }

    .employee-icon { background: linear-gradient(135deg, #E3F2FD, #BBDEFB); }
    .project-icon { background: linear-gradient(135deg, #F3E5F5, #E1BEE7); }
    .leave-icon { background: linear-gradient(135deg, #E8F5E8, #C8E6C9); }
    .birthday-icon { background: linear-gradient(135deg, #FFF3E0, #FFE0B2); }

    .stat-value {
      font-size: 24px;
      font-weight: 700;
      color: var(--neutral-700);
    }

    .stat-label {
      color: var(--neutral-500);
      font-size: 14px;
    }

    .main-content {
      margin-bottom: 32px;
    }

    .card {
      padding: 24px;
    }

    .card-header {
      display: flex;
      justify-content: between;
      align-items: center;
      margin-bottom: 20px;
      border-bottom: 1px solid var(--neutral-300);
      padding-bottom: 12px;
    }

    .card-header h2 {
      font-size: 18px;
      font-weight: 600;
      color: var(--neutral-700);
    }

    .btn-sm {
      padding: 6px 12px;
      font-size: 12px;
    }

    .balance-item {
      margin-bottom: 16px;
    }

    .balance-type {
      font-weight: 600;
      color: var(--neutral-700);
      margin-bottom: 4px;
    }

    .balance-value {
      font-size: 14px;
      color: var(--neutral-600);
      margin-bottom: 4px;
    }

    .balance-bar {
      height: 6px;
      background: var(--neutral-300);
      border-radius: 3px;
      overflow: hidden;
    }

    .balance-fill {
      height: 100%;
      background: linear-gradient(90deg, var(--primary-blue), var(--secondary-teal));
      transition: width 0.3s ease;
    }

    .leave-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 12px 0;
      border-bottom: 1px solid var(--neutral-300);
    }

    .leave-item:last-child {
      border-bottom: none;
    }

    .leave-type {
      font-weight: 600;
      color: var(--neutral-700);
    }

    .leave-dates {
      font-size: 14px;
      color: var(--neutral-500);
    }

    .quick-actions {
      display: flex;
      justify-content: space-between;
      width: 80vw;
      max-width: 80vw;
      gap: 24px;
      padding-left: 24px;
      padding-right: 24px;
      box-sizing: border-box;
    }

    .quick-action {
      flex: 1 1 auto;
      min-width: 0;
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 20px;
      border: 2px solid var(--neutral-300);
      border-radius: var(--border-radius-lg);
      text-decoration: none;
      color: var(--neutral-700);
      transition: all 0.2s ease;
    }

    .quick-action:hover {
      border-color: var(--primary-blue);
      transform: translateY(-2px);
      box-shadow: var(--shadow-md);
    }

    .action-icon {
      font-size: 24px;
      margin-bottom: 8px;
    }

    .action-text {
      font-size: 14px;
      font-weight: 500;
      text-align: center;
    }

    .announcement-item {
      margin-bottom: 20px;
      padding-bottom: 16px;
      border-bottom: 1px solid var(--neutral-300);
    }

    .announcement-item:last-child {
      border-bottom: none;
    }

    .announcement-date {
      font-size: 12px;
      color: var(--neutral-500);
      margin-bottom: 4px;
    }

    .announcement-title {
      font-weight: 600;
      color: var(--neutral-700);
      margin-bottom: 4px;
    }

    .announcement-excerpt {
      font-size: 14px;
      color: var(--neutral-600);
      line-height: 1.4;
    }

    .team-member {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 12px 0;
      border-bottom: 1px solid var(--neutral-300);
    }

    .team-member:last-child {
      border-bottom: none;
    }

    .member-avatar {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      object-fit: cover;
    }

    .member-info {
      flex: 1;
    }

    .member-name {
      font-weight: 600;
      color: var(--neutral-700);
    }

    .member-role {
      font-size: 14px;
      color: var(--neutral-500);
    }

    .member-status {
      font-size: 12px;
    }

    .member-status.online {
      color: var(--success);
    }

    .member-status.away {
      color: var(--warning);
    }

    @media (max-width: 768px) {
      .dashboard {
        padding: 16px;
      }
      
      .quick-actions {
        grid-template-columns: 1fr;
      }
    }

    .chart-placeholder {
      padding: 20px;
      background: var(--neutral-100);
      border-radius: 8px;
      min-height: 200px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .attendance-stats, .performance-stats {
      width: 100%;
    }

    .stat-item, .goal-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 12px;
      padding: 8px 0;
    }

    .stat-label, .goal-label {
      font-weight: 500;
      color: var(--neutral-600);
    }

    .stat-value, .goal-value {
      font-weight: 600;
      color: var(--neutral-700);
    }

    .progress-bar {
      flex: 1;
      height: 8px;
      background: var(--neutral-300);
      border-radius: 4px;
      margin: 0 12px;
      overflow: hidden;
    }

    .progress-fill {
      height: 100%;
      background: linear-gradient(90deg, var(--primary-blue), var(--secondary-teal));
      transition: width 0.3s ease;
    }

    .chart-placeholder p {
      color: var(--neutral-500);
      text-align: center;
    }
  `]
})
export class DashboardComponent implements OnInit, OnDestroy {
  today = new Date();
  currentEmployee: any;
  dashboardStats: any;
  leaveBalance: any = {};
  recentLeaves: any[] = [];
  private alive = true;
  
  // Missing properties for view toggling
  showTeam = true;
  
  // Chart data placeholders (since Chart.js is not installed)
  attendanceChartData = {
    labels: ['Present', 'Absent', 'Late'],
    datasets: [{
      data: [85, 10, 5],
      backgroundColor: ['#4CAF50', '#F44336', '#FF9800']
    }]
  };
  
  attendanceChartOptions = {
    responsive: true,
    maintainAspectRatio: false
  };
  
  performanceChartData = {
    labels: ['Q1', 'Q2', 'Q3', 'Q4'],
    datasets: [{
      label: 'Performance',
      data: [75, 82, 88, 91],
      backgroundColor: '#2196F3'
    }]
  };
  
  performanceChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      y: { beginAtZero: true, max: 100 }
    }
  };

  constructor(
    private sapService: SapService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.currentEmployee = this.authService.getCurrentEmployeeValue();
    this.loadDashboardData();

    // Periodic refresh every 1 hour (3600000 ms)
    interval(3600000)
      .pipe(takeWhile(() => this.alive))
      .subscribe(() => {
        this.refreshPendingLeaves();
      });
  }

  ngOnDestroy(): void {
    this.alive = false;
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  // Missing method for view toggling
  toggleView(): void {
    this.showTeam = !this.showTeam;
  }

  private loadDashboardData(): void {
    this.sapService.getDashboardStats().subscribe(stats => {
      this.dashboardStats = stats;
    });

    this.sapService.getLeaveBalance().subscribe(balance => {
      this.leaveBalance = balance;
    });

    if (this.currentEmployee) {
      this.sapService.getEmployeeLeaves(this.currentEmployee.id).subscribe(leaves => {
        this.recentLeaves = leaves.slice(0, 3);
      });
    }
  }

  private refreshPendingLeaves(): void {
    if (!this.currentEmployee) return;

    this.sapService.getEmployeeLeaves(this.currentEmployee.id).subscribe(leaves => {
      // Update statuses from pending to approved
      let updated = false;
      leaves.forEach(leave => {
        if (leave.status === 'pending') {
          leave.status = 'approved';
          updated = true;

          // Update leave balance accordingly
          if (leave.type && this.leaveBalance[leave.type] !== undefined) {
            this.leaveBalance[leave.type] -= leave.days;
            if (this.leaveBalance[leave.type] < 0) {
              this.leaveBalance[leave.type] = 0;
            }
          }
        }
      });

      if (updated) {
        this.recentLeaves = leaves.slice(0, 3);
      }
    });
  }

  getBalancePercentage(type: any, value: any): number {
    const maxValues: {[key: string]: number} = {
      'Annual': 25,
      'Sick': 10,
      'Personal': 5,
      'Maternity': 90
    };
    if (typeof type !== 'string' || typeof value !== 'number') {
      return 0;
    }
    return (value / (maxValues[type] || 25)) * 100;
  }
}
