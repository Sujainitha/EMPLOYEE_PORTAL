import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';
import { LeaveRequest } from './sap.service';

@Injectable({
  providedIn: 'root'
})
export class LeaveRequestService {
  private leaveRequestSubmittedSource = new Subject<LeaveRequest>();

  leaveRequestSubmitted$ = this.leaveRequestSubmittedSource.asObservable();

  notifyLeaveRequestSubmitted(leaveRequest: LeaveRequest) {
    this.leaveRequestSubmittedSource.next(leaveRequest);
  }
}
