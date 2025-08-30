import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SapService, LeaveRequest } from '../../services/sap.service';
import { AuthService } from '../../services/auth.service';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-leaves',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
     <div class="leaves-container fade-in">
      <!-- HEADER -->
      <div class="leaves-header">
        <span class="header-icon">🗓️</span>
        <h1>Leave Management</h1>
      </div>

      <div class="leaves-list card">
        <h3>Leave History</h3>
        <div class="leaves-table">
          <!-- TABLE HEADER WITH ICONS -->
          <div class="table-header">
            <div class="col-pernr">🆔 Pernr</div>
            <div class="col-attendance-type">⏱️ Attendance Type</div>
            <div class="col-attendance-days">📅 Attendance Days</div>
            <div class="col-subtype">🏷️ Subtype</div>
            <div class="col-break">✂️ Break</div>
            <div class="col-payroll-days">📊 Payroll Days</div>
            <div class="col-payroll-hours">⏰ Payroll Hours</div>
            <div class="col-number"># Number</div>
          </div>

          <!-- TABLE DATA -->
          <div *ngFor="let leave of leaveRequests" class="table-row">
            <div class="col-pernr">{{ leave.Pernr }}</div>
            <div class="col-attendance-type">{{ leave.AttendanceType }}</div>
            <div class="col-attendance-days">{{ leave.AttendanceDays }}</div>
            <div class="col-subtype">{{ leave.Subtype }}</div>
            <div class="col-break">{{ leave.Break }}</div>
            <div class="col-payroll-days">{{ leave.PayrollDays }}</div>
            <div class="col-payroll-hours">{{ leave.PayrollHours }}</div>
            <div class="col-number">{{ leave.Number }}</div>
          </div>

          <!-- NO DATA -->
          <div *ngIf="leaveRequests.length === 0" class="no-data">
            <div class="no-data-icon">📋</div>
            <div class="no-data-text">No leave requests found</div>
            <div class="no-data-subtext">Try adjusting your filters or apply for leave</div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .leaves-container {
      padding: 24px;
      max-width: 1400px;
      margin: 0 auto;
    }

    /* HEADER FIX */
    .leaves-header {
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 12px;
      margin-bottom: 24px;
      background: black;  /* black header */
      padding: 16px;
      border-radius: var(--border-radius-lg);
    }

    .leaves-header h1 {
      font-size: 32px;
      font-weight: 600;
      color: white;       /* white text */
      margin: 0;
    }

    .leaves-header .header-icon {
      font-size: 32px;
      color: white;       /* white icon */
    }

    .leaves-list {
      padding: 24px;
    }

    .leaves-list h3 {
      font-size: 20px;
      font-weight: 600;
      color: var(--neutral-700);
      margin-bottom: 20px;
    }

    .leaves-table {
      border: 1px solid var(--neutral-300);
      border-radius: var(--border-radius-lg);
      overflow: hidden;
    }

    .table-header,
    .table-row {
      display: grid;
      grid-template-columns: 120px 150px 150px 100px 100px 120px 120px 100px;
      align-items: center;
      padding: 12px 16px;
      gap: 16px;
    }
    .col-pernr { grid-column: 1 / 2; }
    .col-attendance-type { grid-column: 2 / 3; }
    .col-attendance-days { grid-column: 3 / 4; }
    .col-subtype { grid-column: 4 / 5; }
    .col-break { grid-column: 5 / 6; }
    .col-payroll-days { grid-column: 6 / 7; }
    .col-payroll-hours { grid-column: 7 / 8; }
    .col-number { grid-column: 8 / 9; }

    /* UPDATED HEADER COLOR */
    .table-header {
      background: #800000;   /* maroon header */
      font-weight: 600;
      font-size: 14px;
      color: white;          /* white text */
    }

    .table-row {
      border-top: 1px solid var(--neutral-300);
      transition: background-color 0.2s ease;
    }

    .table-row:hover {
      background: var(--neutral-200);
    }

    .no-data {
      text-align: center;
      padding: 48px 24px;
    }

    .no-data-icon {
      font-size: 48px;
      margin-bottom: 16px;
      opacity: 0.5;
    }

    .no-data-text {
      font-size: 18px;
      font-weight: 600;
      color: var(--neutral-600);
      margin-bottom: 8px;
    }

    .no-data-subtext {
      color: var(--neutral-500);
    }

    @media (max-width: 768px) {
      .leaves-container { padding: 16px; }

      .leaves-header {
        flex-direction: column;
        text-align: center;
      }

      .table-header,
      .table-row {
        grid-template-columns: 1fr;
        text-align: left;
      }

      .table-header > div,
      .table-row > div {
        padding: 4px 0;
      }
    }
  `]
})
export class LeavesComponent implements OnInit {
  leaves: LeaveRequest[] = [];
  filteredLeaves: LeaveRequest[] = [];
  leaveBalance: any = {};
  showNewLeaveForm = false;
  isSubmitting = false;

  leaveRequests: any[] = []; // New variable to store leave requests from backend

  newLeave: Partial<LeaveRequest> = {
    type: '',
    startDate: '',
    endDate: '',
    reason: ''
  };

  filters = {
    status: '',
    type: '',
    year: ''
  };

  constructor(
    private sapService: SapService,
    private authService: AuthService,
    private http: HttpClient // Add HttpClient for API calls
  ) {}

  ngOnInit(): void {
    this.loadLeaveData();
    this.loadLeaveRequests(); // Load leave requests from backend
  }

  private loadLeaveData(): void {
    const currentEmployee = this.authService.getCurrentEmployeeValue();
    
    if (currentEmployee) {
      this.sapService.getEmployeeLeaves(currentEmployee.id).subscribe(leaves => {
        this.leaves = leaves;
        this.applyFilters();
      });
      this.loadLeaveRequestsByPernr(currentEmployee.id); // Load leave requests by Pernr
    }

    this.sapService.getLeaveBalance().subscribe(balance => {
      this.leaveBalance = balance;
    });
  }

  private loadLeaveRequests(): void {
    // Optionally load all leave requests or handle differently
  }

  private loadLeaveRequestsByPernr(pernr: string): void {
    this.http.post<any[]>('http://localhost:8000/empleave', { Pernr: pernr }).subscribe({
      next: (data) => {
        this.leaveRequests = data;
      },
      error: (error) => {
        console.error('Error loading leave requests:', error);
      }
    });
  }

  calculateDuration(): number {
    if (!this.newLeave.startDate || !this.newLeave.endDate) {
      return 0;
    }

    const start = new Date(this.newLeave.startDate);
    const end = new Date(this.newLeave.endDate);
    
    if (end < start) {
      return 0;
    }

    const timeDiff = end.getTime() - start.getTime();
    return Math.ceil(timeDiff / (1000 * 3600 * 24)) + 1;
  }

  onDateChange(): void {
    // Recalculate duration when dates change
    this.calculateDuration();
  }

  submitLeaveRequest(): void {
    if (!this.newLeave.type || !this.newLeave.startDate || !this.newLeave.endDate || !this.newLeave.reason) {
      return;
    }

    this.isSubmitting = true;

    const leaveRequest: Partial<LeaveRequest> = {
      ...this.newLeave,
      days: this.calculateDuration(),
      employeeId: this.authService.getCurrentEmployeeValue()?.id,
      appliedDate: new Date().toISOString().split('T')[0],
      status: 'pending'
    };

    this.sapService.submitLeaveRequest(leaveRequest).subscribe({
      next: () => {
        this.isSubmitting = false;
        this.showNewLeaveForm = false;
        this.resetLeaveForm();

        // Update leave balance locally
        if (leaveRequest.type && leaveRequest.days) {
          if (this.leaveBalance[leaveRequest.type] !== undefined) {
            this.leaveBalance[leaveRequest.type] -= leaveRequest.days;
            if (this.leaveBalance[leaveRequest.type] < 0) {
              this.leaveBalance[leaveRequest.type] = 0;
            }
          }
        }

        // Add new leave request to recent leave requests list
        this.leaveRequests.unshift({
          Pernr: this.authService.getCurrentEmployeeValue()?.id,
          AttendanceType: leaveRequest.type,
          AttendanceDays: leaveRequest.days,
          Subtype: '',
          Break: '',
          PayrollDays: leaveRequest.days,
          PayrollHours: leaveRequest.days ? leaveRequest.days * 8 : 0,
          Number: '',
          startDate: leaveRequest.startDate,
          endDate: leaveRequest.endDate,
          status: 'pending'
        });

        this.loadLeaveData();
      },
      error: () => {
        this.isSubmitting = false;
      }
    });
  }

  cancelLeaveForm(): void {
    this.showNewLeaveForm = false;
    this.resetLeaveForm();
  }

  private resetLeaveForm(): void {
    this.newLeave = {
      type: '',
      startDate: '',
      endDate: '',
      reason: ''
    };
  }

  applyFilters(): void {
    this.filteredLeaves = this.leaves.filter(leave => {
      let match = true;

      if (this.filters.status && leave.status !== this.filters.status) {
        match = false;
      }

      if (this.filters.type && leave.type !== this.filters.type) {
        match = false;
      }

      if (this.filters.year) {
        const leaveYear = new Date(leave.startDate).getFullYear().toString();
        if (leaveYear !== this.filters.year) {
          match = false;
        }
      }

      return match;
    });
  }

  resetFilters(): void {
    this.filters = {
      status: '',
      type: '',
      year: ''
    };
    this.applyFilters();
  }
}