import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, Router, NavigationEnd, RouterModule } from '@angular/router';
import { AuthService, User } from './services/auth.service';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-root',
  imports: [CommonModule, RouterOutlet, RouterModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  title = 'Mogulz Platform';
  currentUser: User | null = null;
  showNavbar = true;
  isDashboardView = false;
  userMenuOpen = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    this.authService.currentUser.subscribe(user => {
      this.currentUser = user;
    });

    // Set initial navbar state based on current URL
    this.updateNavbarVisibility(this.router.url);

    // Hide navbar on auth pages and dashboard
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: NavigationEnd) => {
      this.updateNavbarVisibility(event.url);
    });
  }

  private updateNavbarVisibility(url: string): void {
    const isAuth = url.includes('/login') || url.includes('/register');
    const isDashboard = url === '/dashboard' || url === '/' || url.startsWith('/dashboard');
    
    this.showNavbar = !isAuth && !isDashboard; // Hide navbar on auth pages AND dashboard
    this.isDashboardView = isDashboard; // Track if we're on dashboard
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  hasManagerAccess(): boolean {
    return this.authService.hasManagerAccess();
  }

  toggleUserMenu(): void {
    this.userMenuOpen = !this.userMenuOpen;
  }

  getUserInitials(): string {
    if (!this.currentUser) return 'U';
    const first = this.currentUser.firstName?.[0] || '';
    const last = this.currentUser.lastName?.[0] || '';
    return (first + last).toUpperCase() || 'U';
  }
}
