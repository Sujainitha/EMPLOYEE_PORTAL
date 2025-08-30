
import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { Observable, tap, map } from 'rxjs';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css'],
  standalone: true,
  imports: [CommonModule]
})
export class ProfileComponent implements OnInit {
  profile$: Observable<any> | undefined;

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    const currentEmployee = this.authService.getCurrentEmployeeValue();
    if (currentEmployee) {
      this.profile$ = this.authService.getProfile(currentEmployee.id).pipe(
        tap(data => console.log('Profile data received:', data)),
        map(profiles => profiles && profiles.length > 0 ? profiles[0] : null)
      );
    }
  }
}
