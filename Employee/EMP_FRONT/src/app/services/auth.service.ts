import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface Employee {
  id: string;
  name: string;
  email: string;
  department: string;
  position: string;
  avatar: string;
  manager?: string;
  joinDate: string;
  phone: string;
  location: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private isAuthenticatedSubject = new BehaviorSubject<boolean>(false);
  private currentEmployeeSubject = new BehaviorSubject<Employee | null>(null);
  private apiUrl = 'http://localhost:5004';

  constructor(private http: HttpClient) {
    this.checkAuthStatus();
  }

  private checkAuthStatus(): void {
    const token = localStorage.getItem('employeeToken');
    const employeeData = localStorage.getItem('currentEmployee');
    
    if (token && employeeData) {
      this.isAuthenticatedSubject.next(true);
      this.currentEmployeeSubject.next(JSON.parse(employeeData));
    } else {
      this.clearAuthData();
    }
  }

  login(employeeId: string, password: string): Observable<boolean> {
    return this.http.post<any>(`http://localhost:8000/emplogin`, {
      EMP_ID: employeeId,
      PASSWORD: password
    }).pipe(
      map(response => {
        if (response && response.d) {
          // Map SAP response to Employee interface
          const employee: Employee = {
            id: response.d.EMP_ID,
            name: 'Employee ' + response.d.EMP_ID,
            email: response.d.EMP_ID + '@company.com',
            department: 'TBD',
            position: 'Employee',
            avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400',
            joinDate: new Date().toISOString().split('T')[0],
            phone: '+1 (555) 000-0000',
            location: 'Office Location'
          };

          const token = `token_${response.d.EMP_ID}_${Date.now()}`;
          localStorage.setItem('employeeToken', token);
          localStorage.setItem('currentEmployee', JSON.stringify(employee));
          
          this.isAuthenticatedSubject.next(true);
          this.currentEmployeeSubject.next(employee);
          return true;
        }
        return false;
      })
    );
  }

  logout(): void {
    this.clearAuthData();
  }
  // Existing fetchPayslipPdf is fine




  private clearAuthData(): void {
    localStorage.removeItem('employeeToken');
    localStorage.removeItem('currentEmployee');
    this.isAuthenticatedSubject.next(false);
    this.currentEmployeeSubject.next(null);
  }

  isAuthenticated(): boolean {
    return this.isAuthenticatedSubject.value;
  }

  getCurrentEmployee(): Observable<Employee | null> {
    return this.currentEmployeeSubject.asObservable();
  }

  getCurrentEmployeeValue(): Employee | null {
    return this.currentEmployeeSubject.value;
  }

  getCurrentUser(): Employee | null {
    return this.currentEmployeeSubject.value;
  }

  getProfile(pernr: string): Observable<any> {
    return this.http.post<any>(`http://localhost:8000/empprofile`, { Pernr: pernr });
  }
}
