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
    <!-- Navigation Bar -->
    <nav class="navbar" *ngIf="showNavbar && currentUser">
      <div class="nav-container">
        <div class="nav-brand">
          <div class="brand-logo">M</div>
          <h2>{{title}}</h2>
        </div>
        
        <!-- Mobile menu toggle -->
        <button class="mobile-menu-toggle" (click)="toggleMobileMenu()" [class.active]="mobileMenuOpen">
          <span></span>
          <span></span>
          <span></span>
        </button>

        <div class="nav-menu" [class.mobile-open]="mobileMenuOpen">
          <!-- Core Navigation -->
          <a routerLink="/dashboard" class="nav-link" routerLinkActive="active" (click)="closeMobileMenu()">
            <span class="nav-icon">📊</span>
            <span class="nav-text">Dashboard</span>
          </a>
          
          <a routerLink="/social" class="nav-link" routerLinkActive="active" (click)="closeMobileMenu()">
            <span class="nav-icon">🌐</span>
            <span class="nav-text">Social</span>
          </a>
          
          <a routerLink="/jobs" class="nav-link" routerLinkActive="active" (click)="closeMobileMenu()">
            <span class="nav-icon">💼</span>
            <span class="nav-text">Jobs</span>
          </a>
          
          <!-- Business Operations -->
          <div class="nav-dropdown">
            <span class="nav-link dropdown-toggle">
              <span class="nav-icon">🏢</span>
              <span class="nav-text">Business</span>
              <span class="dropdown-arrow">▼</span>
            </span>
            <div class="dropdown-content">
              <a routerLink="/products" class="dropdown-link" (click)="closeMobileMenu()">
                <span class="dropdown-icon">�</span>
                Products
              </a>
              <a routerLink="/warehouse" class="dropdown-link" (click)="closeMobileMenu()">
                <span class="dropdown-icon">🏪</span>
                Warehouse
              </a>
              <a routerLink="/contacts" class="dropdown-link" (click)="closeMobileMenu()">
                <span class="dropdown-icon">📞</span>
                Contacts
              </a>
            </div>
          </div>
          
          <!-- Management (Manager/CEO/HR only) -->
          <div *ngIf="hasManagerAccess()" class="nav-dropdown">
            <span class="nav-link dropdown-toggle">
              <span class="nav-icon">⚙️</span>
              <span class="nav-text">Management</span>
              <span class="dropdown-arrow">▼</span>
            </span>
            <div class="dropdown-content">
              <a routerLink="/users" class="dropdown-link" (click)="closeMobileMenu()">
                <span class="dropdown-icon">�</span>
                Users
              </a>
              <a routerLink="/organigram" class="dropdown-link" (click)="closeMobileMenu()">
                <span class="dropdown-icon">🏗️</span>
                Organigram
              </a>
              <a routerLink="/company" class="dropdown-link" (click)="closeMobileMenu()">
                <span class="dropdown-icon">�</span>
                Company
              </a>
              <a routerLink="/salaries" class="dropdown-link" (click)="closeMobileMenu()">
                <span class="dropdown-icon">�</span>
                Salaries
              </a>
            </div>
          </div>
          
          <!-- User menu -->
          <div class="nav-dropdown user-menu">
            <span class="nav-link dropdown-toggle user-toggle">
              <div class="user-avatar">{{getUserInitials()}}</div>
              <div class="user-info">
                <span class="user-name">{{currentUser.firstName}} {{currentUser.lastName}}</span>
                <span class="user-role">{{currentUser.role}}</span>
              </div>
              <span class="dropdown-arrow">▼</span>
            </span>
            <div class="dropdown-content user-dropdown">
              <div class="user-details">
                <div class="user-avatar-large">{{getUserInitials()}}</div>
                <div class="user-details-text">
                  <strong>{{currentUser.firstName}} {{currentUser.lastName}}</strong>
                  <span>{{currentUser.role}}</span>
                  <span>{{currentUser.email}}</span>
                </div>
              </div>
              <hr>
              <a href="#" class="dropdown-link">
                <span class="dropdown-icon">👤</span>
                Profile Settings
              </a>
              <a href="#" class="dropdown-link">
                <span class="dropdown-icon">🔔</span>
                Notifications
              </a>
              <hr>
              <button (click)="logout()" class="dropdown-link logout-btn">
                <span class="dropdown-icon">🚪</span>
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>

    <!-- Main Content -->
    <main class="main-content" [class.with-navbar]="showNavbar && currentUser">
      <router-outlet></router-outlet>
    </main>
  `,
  styles: [`
    .navbar {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      background: rgba(255, 255, 255, 0.95);
      backdrop-filter: blur(20px);
      border-bottom: 1px solid rgba(226, 232, 240, 0.8);
      z-index: 1000;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
    }

    .nav-container {
      max-width: 1400px;
      margin: 0 auto;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 20px;
      height: 70px;
      position: relative;
    }

    .mobile-menu-toggle {
      display: none;
      flex-direction: column;
      justify-content: space-around;
      width: 24px;
      height: 24px;
      background: transparent;
      border: none;
      cursor: pointer;
      padding: 0;
      z-index: 10;
    }

    .mobile-menu-toggle span {
      width: 24px;
      height: 3px;
      background: #4a5568;
      border-radius: 3px;
      transition: all 0.3s linear;
      position: relative;
      transform-origin: 1px;
    }

    .mobile-menu-toggle.active span:first-child {
      transform: rotate(45deg);
    }

    .mobile-menu-toggle.active span:nth-child(2) {
      opacity: 0;
      transform: translateX(20px);
    }

    .mobile-menu-toggle.active span:last-child {
      transform: rotate(-45deg);
    }

    .nav-brand {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .brand-logo {
      width: 40px;
      height: 40px;
      background: linear-gradient(135deg, #667eea, #764ba2);
      border-radius: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-weight: bold;
      font-size: 18px;
      box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
    }

    .nav-brand h2 {
      font-size: 1.5rem;
      font-weight: 700;
      background: linear-gradient(135deg, #667eea, #764ba2);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      margin: 0;
    }

    .nav-menu {
      display: flex;
      align-items: center;
      gap: 6px;
      flex-wrap: wrap;
    }

    .nav-link {
      display: flex;
      align-items: center;
      gap: 6px;
      padding: 8px 12px;
      color: #4a5568;
      text-decoration: none;
      border-radius: 8px;
      font-weight: 500;
      font-size: 0.9rem;
      transition: all 0.3s ease;
      cursor: pointer;
      position: relative;
      white-space: nowrap;
    }

    .nav-link:hover,
    .nav-link.active {
      background: rgba(102, 126, 234, 0.1);
      color: #667eea;
      transform: translateY(-1px);
    }

    .nav-icon {
      font-size: 1rem;
      flex-shrink: 0;
    }

    .nav-text {
      display: inline;
    }

    .nav-dropdown {
      position: relative;
      display: inline-block;
    }

    .dropdown-toggle {
      position: relative;
    }

    .dropdown-arrow {
      font-size: 0.7rem;
      margin-left: 5px;
      transition: transform 0.3s ease;
    }

    .nav-dropdown:hover .dropdown-arrow {
      transform: rotate(180deg);
    }

    .dropdown-content {
      position: absolute;
      top: 100%;
      left: 0;
      background: white;
      border-radius: 12px;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.15);
      border: 1px solid rgba(226, 232, 240, 0.8);
      min-width: 200px;
      opacity: 0;
      visibility: hidden;
      transform: translateY(-10px);
      transition: all 0.3s ease;
      z-index: 1001;
      backdrop-filter: blur(20px);
      overflow: hidden;
    }

    .nav-dropdown:hover .dropdown-content {
      opacity: 1;
      visibility: visible;
      transform: translateY(0);
    }

    .dropdown-link {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 12px 16px;
      color: #4a5568;
      text-decoration: none;
      transition: all 0.3s ease;
      border: none;
      background: none;
      width: 100%;
      text-align: left;
      cursor: pointer;
      font-size: 0.9rem;
    }

    .dropdown-link:hover {
      background: rgba(102, 126, 234, 0.1);
      color: #667eea;
    }

    .dropdown-icon {
      font-size: 1rem;
      width: 20px;
      text-align: center;
    }

    .user-menu .dropdown-toggle {
      padding: 8px 12px;
    }

    .user-toggle {
      gap: 10px;
      max-width: 200px;
    }

    .user-avatar {
      width: 32px;
      height: 32px;
      border-radius: 8px;
      background: linear-gradient(135deg, #667eea, #764ba2);
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-weight: bold;
      font-size: 0.9rem;
      flex-shrink: 0;
    }

    .user-info {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      flex: 1;
      min-width: 0;
    }

    .user-name {
      font-weight: 600;
      font-size: 0.9rem;
      color: #2d3748;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      max-width: 120px;
    }

    .user-role {
      font-size: 0.75rem;
      color: #667eea;
      font-weight: 500;
    }

    .user-dropdown {
      right: 0;
      left: auto;
      min-width: 280px;
    }

    .user-details {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 16px;
      border-bottom: 1px solid rgba(226, 232, 240, 0.8);
    }

    .user-avatar-large {
      width: 48px;
      height: 48px;
      border-radius: 12px;
      background: linear-gradient(135deg, #667eea, #764ba2);
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-weight: bold;
      font-size: 1.2rem;
      flex-shrink: 0;
    }

    .user-details-text {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .user-details-text strong {
      color: #2d3748;
      font-size: 0.95rem;
    }

    .user-details-text span {
      color: #6b7280;
      font-size: 0.8rem;
    }

    .logout-btn {
      color: #ef4444 !important;
    }

    .logout-btn:hover {
      background: rgba(239, 68, 68, 0.1) !important;
    }

    hr {
      margin: 0;
      border: none;
      height: 1px;
      background: rgba(226, 232, 240, 0.8);
    }

    .main-content {
      min-height: 100vh;
      transition: all 0.3s ease;
    }

    .main-content.with-navbar {
      padding-top: 70px;
    }

    /* Responsive Design */
    @media (max-width: 1024px) {
      .nav-container {
        padding: 0 15px;
      }
      
      .nav-link {
        padding: 8px 10px;
        font-size: 0.85rem;
      }
      
      .nav-text {
        display: none;
      }
      
      .nav-icon {
        font-size: 1.1rem;
      }
    }

    @media (max-width: 768px) {
      .mobile-menu-toggle {
        display: flex;
      }
      
      .nav-menu {
        position: fixed;
        top: 70px;
        left: 0;
        right: 0;
        background: rgba(255, 255, 255, 0.98);
        backdrop-filter: blur(20px);
        flex-direction: column;
        align-items: stretch;
        gap: 0;
        padding: 20px;
        box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
        transform: translateY(-100%);
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        max-height: calc(100vh - 70px);
        overflow-y: auto;
      }
      
      .nav-menu.mobile-open {
        transform: translateY(0);
        opacity: 1;
        visibility: visible;
      }
      
      .nav-link {
        width: 100%;
        padding: 15px 20px;
        font-size: 1rem;
        border-radius: 12px;
        margin-bottom: 8px;
        justify-content: flex-start;
      }
      
      .nav-text {
        display: inline;
      }
      
      .nav-dropdown {
        width: 100%;
      }
      
      .dropdown-content {
        position: static;
        visibility: visible;
        opacity: 1;
        transform: none;
        box-shadow: none;
        background: rgba(102, 126, 234, 0.05);
        border-radius: 12px;
        margin-top: 8px;
        padding: 10px;
      }
      
      .dropdown-link {
        padding: 12px 15px;
        margin-bottom: 4px;
      }
      
      .user-info {
        display: none;
      }
      
      .main-content.with-navbar {
        padding-top: 70px;
      }
    }

    @media (max-width: 480px) {
      .nav-container {
        padding: 0 10px;
        height: 60px;
      }
      
      .nav-menu {
        top: 60px;
      }
      
      .brand-logo {
        width: 35px;
        height: 35px;
        font-size: 16px;
      }
      
      .nav-brand h2 {
        font-size: 1.3rem;
      }
      
      .main-content.with-navbar {
        padding-top: 60px;
      }
    }
  `]
})
export class AppComponent implements OnInit {
  title = 'Mogulz Platform';
  currentUser: User | null = null;
  showNavbar = true;
  mobileMenuOpen = false;
  userMenuOpen = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    this.authService.currentUser.subscribe(user => {
      this.currentUser = user;
    });

    // Hide navbar on auth pages
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: NavigationEnd) => {
      this.showNavbar = !event.url.includes('/login') && !event.url.includes('/register');
    });
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  hasManagerAccess(): boolean {
    return this.authService.hasManagerAccess();
  }

  getUserInitials(): string {
    if (!this.currentUser) return 'U';
    const first = this.currentUser.firstName?.[0] || '';
    const last = this.currentUser.lastName?.[0] || '';
    return (first + last).toUpperCase() || 'U';
  }

  toggleMobileMenu(): void {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }

  closeMobileMenu(): void {
    this.mobileMenuOpen = false;
  }

  toggleUserMenu(): void {
    this.userMenuOpen = !this.userMenuOpen;
  }
}
