import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, interval } from 'rxjs';

export interface LeaveRequest {
  id: string;
  employeeId: string;
  type: string;
  startDate: string;
  endDate: string;
  days: number;
  status: 'pending' | 'approved' | 'rejected';
  reason: string;
  appliedDate: string;
  approver?: string;
}

export interface Payslip {
  id: string;
  employeeId: string;
  month: string;
  year: number;
  basicSalary: number;
  allowances: number;
  deductions: number;
  netPay: number;
  generatedDate: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  status: string;
  progress: number;
  startDate: string;
  endDate: string;
  teamMembers: string[];
  budget: number;
  spent: number;
}

export interface PerformanceData {
  employeeId: string;
  quarter: string;
  year: number;
  overallRating: number;
  goals: {
    name: string;
    target: number;
    achieved: number;
    status: string;
  }[];
  skills: {
    name: string;
    rating: number;
    trend: 'up' | 'down' | 'stable';
  }[];
}

@Injectable({
  providedIn: 'root'
})
export class SapService {
  private leaveBalanceSubject = new BehaviorSubject<{[key: string]: number}>({
    'Annual': 25,
    'Sick': 10,
    'Personal': 5,
    'Maternity': 90
  });

  private dashboardStatsSubject = new BehaviorSubject<any>({
    totalEmployees: 1247,
    activeProjects: 23,
    pendingLeaves: 8,
    thisMonthBirthdays: 12,
    announcements: 3
  });

  private baseUrl = 'http://localhost:8000';

  constructor(private http: HttpClient) {
    interval(30000).subscribe(() => {
      this.updateDashboardStats();
    });
  }

  getEmployeeLeaves(employeeId: string): Observable<LeaveRequest[]> {
    const mockLeaves: LeaveRequest[] = [
      {
        id: 'LV001',
        employeeId,
        type: 'Annual',
        startDate: '2024-12-20',
        endDate: '2024-12-30',
        days: 8,
        status: 'approved',
        reason: 'Year-end vacation',
        appliedDate: '2024-11-15',
        approver: 'EMP005'
      },
      {
        id: 'LV002',
        employeeId,
        type: 'Sick',
        startDate: '2024-11-05',
        endDate: '2024-11-06',
        days: 2,
        status: 'approved',
        reason: 'Medical appointment',
        appliedDate: '2024-11-04',
        approver: 'EMP005'
      },
      {
        id: 'LV003',
        employeeId,
        type: 'Personal',
        startDate: '2025-01-15',
        endDate: '2025-01-15',
        days: 1,
        status: 'pending',
        reason: 'Personal work',
        appliedDate: '2024-12-10'
      }
    ];

    return new Observable(observer => {
      setTimeout(() => {
        observer.next(mockLeaves);
        observer.complete();
      }, 500);
    });
  }

  submitLeaveRequest(request: Partial<LeaveRequest>): Observable<boolean> {
    return new Observable(observer => {
      setTimeout(() => {
        observer.next(true);
        observer.complete();
      }, 1000);
    });
  }
 sendPayslipMail(formData: FormData) {
  return this.http.post(`/api/payslip/sendMail`, formData, { responseType: 'text' });
}
  getEmployeePayslips(employeeId: string): Observable<Payslip[]> {
    const mockPayslips: Payslip[] = [];
    const months = ['January', 'February', 'March', 'April', 'May', 'June', 
                   'July', 'August', 'September', 'October', 'November', 'December'];
    
    for (let i = 0; i < 12; i++) {
      mockPayslips.push({
        id: `PAY${String(i + 1).padStart(3, '0')}`,
        employeeId,
        month: months[i],
        year: 2024,
        basicSalary: 75000,
        allowances: 15000,
        deductions: 18000,
        netPay: 72000,
        generatedDate: `2024-${String(i + 1).padStart(2, '0')}-01`
      });
    }

    return new Observable(observer => {
      setTimeout(() => {
        observer.next(mockPayslips);
        observer.complete();
      }, 500);
    });
  }

  fetchEmployeePayslip(empId: string): Observable<any[]> {
    return this.http.post<any[]>(`${this.baseUrl}/emppayslip`, { EmpId: empId });
  }

  fetchPayslipPdf(pernr: string): Observable<Blob> {
    return this.http.post(`${this.baseUrl}/emppayslip-pdf`, { Pernr: pernr }, { responseType: 'blob' });
  }

  getProjects(): Observable<Project[]> {
    const mockProjects: Project[] = [
      {
        id: 'PRJ001',
        name: 'Digital Transformation Initiative',
        description: 'Modernizing legacy systems and implementing cloud solutions',
        status: 'In Progress',
        progress: 75,
        startDate: '2024-01-15',
        endDate: '2024-12-31',
        teamMembers: ['EMP001', 'EMP002', 'EMP003'],
        budget: 500000,
        spent: 375000
      },
      {
        id: 'PRJ002',
        name: 'Employee Portal Enhancement',
        description: 'Upgrading the employee self-service portal',
        status: 'Planning',
        progress: 25,
        startDate: '2024-11-01',
        endDate: '2025-03-31',
        teamMembers: ['EMP001', 'EMP004'],
        budget: 150000,
        spent: 37500
      }
    ];

    return new Observable(observer => {
      setTimeout(() => {
        observer.next(mockProjects);
        observer.complete();
      }, 500);
    });
  }

  getPerformanceData(employeeId: string): Observable<PerformanceData> {
    const mockData: PerformanceData = {
      employeeId,
      quarter: 'Q4',
      year: 2024,
      overallRating: 4.2,
      goals: [
        { name: 'Project Delivery', target: 100, achieved: 95, status: 'on-track' },
        { name: 'Code Quality', target: 90, achieved: 92, status: 'exceeded' },
        { name: 'Team Collaboration', target: 85, achieved: 88, status: 'exceeded' },
        { name: 'Learning & Development', target: 80, achieved: 75, status: 'needs-attention' }
      ],
      skills: [
        { name: 'Angular', rating: 4.5, trend: 'up' },
        { name: 'TypeScript', rating: 4.2, trend: 'stable' },
        { name: 'Leadership', rating: 3.8, trend: 'up' },
        { name: 'Communication', rating: 4.0, trend: 'stable' }
      ]
    };

    return new Observable(observer => {
      setTimeout(() => {
        observer.next(mockData);
        observer.complete();
      }, 500);
    });
  }

  getLeaveBalance(): Observable<{[key: string]: number}> {
    return this.leaveBalanceSubject.asObservable();
  }

  getDashboardStats(): Observable<any> {
    return this.dashboardStatsSubject.asObservable();
  }

  private updateDashboardStats(): void {
    const current = this.dashboardStatsSubject.value;
    this.dashboardStatsSubject.next({
      ...current,
      pendingLeaves: current.pendingLeaves + Math.floor(Math.random() * 3) - 1
    });
  }

  getOrgChartData(): Observable<any> {
    const orgData = {
      name: 'John Smith',
      position: 'CEO',
      id: 'EMP000',
      avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400',
      children: [
        {
          name: 'Emily Davis',
          position: 'VP Engineering',
          id: 'EMP005',
          avatar: 'https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=400',
          children: [
            {
              name: 'Sarah Johnson',
              position: 'Senior Software Engineer',
              id: 'EMP001',
              avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400'
            }
          ]
        },
        {
          name: 'Robert Wilson',
          position: 'VP Marketing',
          id: 'EMP006',
          avatar: 'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=400',
          children: [
            {
              name: 'Michael Chen',
              position: 'Marketing Manager',
              id: 'EMP002',
              avatar: 'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=400'
            }
          ]
        }
      ]
    };

    return new Observable(observer => {
      setTimeout(() => {
        observer.next(orgData);
        observer.complete();
      }, 500);
    });
  }
}
