import { Component } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  template: `
    <div class="app">
      <ng-container *ngIf="!isLoginPage">
        <app-header></app-header>
      </ng-container>
      <main class="main-content" [class.with-header]="showHeader && !isLoginPage">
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
  isLoginPage = false;

  constructor(public authService: AuthService, public router: Router) {
    // Set initial header visibility
    this.updateHeaderVisibility(this.router.url);

    this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        this.updateHeaderVisibility(event.urlAfterRedirects);
      }
    });
  }

  private updateHeaderVisibility(url: string): void {
    this.isLoginPage = /^\/login($|[/?#])/.test(url);
    this.showHeader = !this.isLoginPage;
  }
}
