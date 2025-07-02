import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { AuthService, User } from '../../services/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {
  currentUser: User | null = null;
  userMenuOpen = false;
  stats = {
    totalEmployees: 47,
    activeProjects: 12,
    pendingTasks: 23
  };

  recentActivities = [
    { 
      type: 'user', 
      icon: '👤',
      title: 'New Employee Added', 
      description: 'Sarah Johnson joined as Product Manager',
      time: '2 hours ago' 
    },
    { 
      type: 'product', 
      icon: '📦',
      title: 'Product Updated', 
      description: 'Laptop Pro specifications updated',
      time: '4 hours ago' 
    },
    { 
      type: 'order', 
      icon: '📊',
      title: 'New Order Received', 
      description: 'Order #1234 from Tech Solutions Inc.',
      time: '6 hours ago' 
    },
    { 
      type: 'social', 
      icon: '📱',
      title: 'Company Post Published', 
      description: 'Q4 achievements shared on social media',
      time: '8 hours ago' 
    }
  ];

  constructor(private authService: AuthService, private router: Router) {}

  ngOnInit() {
    this.authService.currentUser.subscribe(user => {
      this.currentUser = user;
      if (user) {
        this.loadDashboardData();
      }
    });
  }

  loadDashboardData() {
    // Mock data - in real app, fetch from APIs
    this.stats = {
      totalEmployees: 47,
      activeProjects: 12,
      pendingTasks: 23
    };
  }

  hasManagerAccess(): boolean {
    return this.authService.hasManagerAccess();
  }

  toggleUserMenu(): void {
    this.userMenuOpen = !this.userMenuOpen;
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
