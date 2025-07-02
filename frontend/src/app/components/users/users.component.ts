import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="users-container">
      <div class="header-section">
        <div class="header-content">
          <div class="icon-wrapper">
            <div class="users-icon">👥</div>
          </div>
          <h1>User Management</h1>
          <p>Manage employees, departments, and organizational structure</p>
          <div class="access-badge">Full Access Enabled</div>
        </div>
      </div>

      <div class="stats-section">
        <div class="stat-card">
          <div class="stat-icon">👨‍💼</div>
          <div class="stat-content">
            <h3>156</h3>
            <p>Total Employees</p>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon">🏢</div>
          <div class="stat-content">
            <h3>12</h3>
            <p>Departments</p>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon">📈</div>
          <div class="stat-content">
            <h3>4.7</h3>
            <p>Avg. Rating</p>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon">🎯</div>
          <div class="stat-content">
            <h3>89%</h3>
            <p>Performance</p>
          </div>
        </div>
      </div>

      <div class="actions-section">
        <button class="action-btn primary" (click)="addEmployee()">
          <span class="btn-icon">➕</span>
          Add Employee
        </button>
        <button class="action-btn" (click)="manageDepartments()">
          <span class="btn-icon">🏢</span>
          Manage Departments
        </button>
        <button class="action-btn" (click)="viewReports()">
          <span class="btn-icon">📊</span>
          View Reports
        </button>
        <button class="action-btn" (click)="bulkActions()">
          <span class="btn-icon">⚡</span>
          Bulk Actions
        </button>
      </div>
      
      <div class="feature-grid">
        <div class="feature-card employees">
          <div class="card-header">
            <h3>👥 Employee Directory</h3>
            <span class="card-badge">Core</span>
          </div>
          <p>Comprehensive employee management with profiles, contact information, and role assignments</p>
          <div class="feature-list">
            <div class="feature-item">✓ Employee profiles</div>
            <div class="feature-item">✓ Contact management</div>
            <div class="feature-item">✓ Role assignments</div>
            <div class="feature-item">✓ Access controls</div>
          </div>
          <button class="feature-btn" (click)="manageEmployees()">Manage Employees</button>
        </div>

        <div class="feature-card departments">
          <div class="card-header">
            <h3>🏢 Department Structure</h3>
            <span class="card-badge">Organize</span>
          </div>
          <p>Organize your workforce into logical departments with clear hierarchies and reporting structures</p>
          <div class="feature-list">
            <div class="feature-item">✓ Department creation</div>
            <div class="feature-item">✓ Hierarchy management</div>
            <div class="feature-item">✓ Team assignments</div>
            <div class="feature-item">✓ Budget allocation</div>
          </div>
          <button class="feature-btn" (click)="manageDepartments()">Manage Departments</button>
        </div>

        <div class="feature-card ratings">
          <div class="card-header">
            <h3>⭐ Performance Ratings</h3>
            <span class="card-badge">Evaluate</span>
          </div>
          <p>Track and evaluate employee performance with comprehensive rating systems and feedback tools</p>
          <div class="feature-list">
            <div class="feature-item">✓ Performance reviews</div>
            <div class="feature-item">✓ Goal tracking</div>
            <div class="feature-item">✓ Feedback system</div>
            <div class="feature-item">✓ Growth planning</div>
          </div>
          <button class="feature-btn" (click)="viewRatings()">View Ratings</button>
        </div>

        <div class="feature-card analytics">
          <div class="card-header">
            <h3>📊 HR Analytics</h3>
            <span class="card-badge">Insights</span>
          </div>
          <p>Gain insights into workforce trends, productivity metrics, and organizational effectiveness</p>
          <div class="feature-list">
            <div class="feature-item">✓ Workforce analytics</div>
            <div class="feature-item">✓ Productivity metrics</div>
            <div class="feature-item">✓ Turnover analysis</div>
            <div class="feature-item">✓ Cost optimization</div>
          </div>
          <button class="feature-btn" (click)="viewAnalytics()">View Analytics</button>
        </div>
      </div>

      <div class="recent-activity">
        <h3>Recent Activity</h3>
        <div class="activity-list">
          <div class="activity-item">
            <div class="activity-icon">👤</div>
            <div class="activity-content">
              <p><strong>John Smith</strong> joined Engineering Department</p>
              <span class="activity-time">2 hours ago</span>
            </div>
          </div>
          <div class="activity-item">
            <div class="activity-icon">⭐</div>
            <div class="activity-content">
              <p><strong>Sarah Johnson</strong> received performance review</p>
              <span class="activity-time">5 hours ago</span>
            </div>
          </div>
          <div class="activity-item">
            <div class="activity-icon">🏢</div>
            <div class="activity-content">
              <p><strong>Marketing Department</strong> restructured</p>
              <span class="activity-time">1 day ago</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .users-container {
      min-height: 100vh;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      padding: 0;
      margin: 0;
    }

    .header-section {
      background: linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.9) 100%);
      backdrop-filter: blur(20px);
      padding: 60px 20px;
      text-align: center;
      border-bottom: 1px solid rgba(255,255,255,0.2);
    }

    .header-content {
      max-width: 800px;
      margin: 0 auto;
    }

    .icon-wrapper {
      margin-bottom: 20px;
    }

    .users-icon {
      font-size: 3.5rem;
      animation: pulse 2s infinite;
    }

    @keyframes pulse {
      0% { transform: scale(1); }
      50% { transform: scale(1.1); }
      100% { transform: scale(1); }
    }

    .header-section h1 {
      font-size: 3.5rem;
      font-weight: 700;
      margin: 20px 0;
      background: linear-gradient(135deg, #667eea, #764ba2);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .header-section p {
      font-size: 1.3rem;
      color: #666;
      margin-bottom: 20px;
    }

    .access-badge {
      display: inline-block;
      background: linear-gradient(135deg, #ff6b6b, #ee5a6f);
      color: white;
      padding: 8px 20px;
      border-radius: 20px;
      font-size: 0.9rem;
      font-weight: 600;
    }

    .stats-section {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 20px;
      max-width: 1000px;
      margin: -30px auto 40px;
      padding: 0 20px;
      position: relative;
      z-index: 2;
    }

    .stat-card {
      background: rgba(255,255,255,0.95);
      backdrop-filter: blur(20px);
      border-radius: 20px;
      padding: 25px;
      text-align: center;
      border: 1px solid rgba(255,255,255,0.2);
      transition: all 0.3s ease;
    }

    .stat-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 15px 30px rgba(0,0,0,0.15);
    }

    .stat-icon {
      font-size: 2.5rem;
      margin-bottom: 10px;
    }

    .stat-content h3 {
      font-size: 2rem;
      font-weight: 700;
      color: #333;
      margin: 0;
    }

    .stat-content p {
      color: #666;
      margin: 5px 0 0 0;
      font-weight: 500;
    }

    .actions-section {
      display: flex;
      justify-content: center;
      gap: 20px;
      margin: 40px 0;
      padding: 0 20px;
      flex-wrap: wrap;
    }

    .action-btn {
      background: rgba(255,255,255,0.2);
      color: white;
      border: 2px solid rgba(255,255,255,0.3);
      padding: 12px 25px;
      border-radius: 25px;
      cursor: pointer;
      font-weight: 600;
      transition: all 0.3s ease;
      backdrop-filter: blur(10px);
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .action-btn:hover {
      background: rgba(255,255,255,0.9);
      color: #667eea;
      transform: translateY(-2px);
    }

    .action-btn.primary {
      background: linear-gradient(135deg, #667eea, #764ba2);
      border: none;
    }

    .action-btn.primary:hover {
      background: linear-gradient(135deg, #5a6fd8, #6a4190);
      color: white;
    }

    .btn-icon {
      font-size: 1.1rem;
    }

    .feature-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
      gap: 30px;
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 20px 40px;
    }

    .feature-card {
      background: rgba(255,255,255,0.95);
      border-radius: 20px;
      padding: 30px;
      backdrop-filter: blur(20px);
      border: 1px solid rgba(255,255,255,0.2);
      transition: all 0.3s ease;
      position: relative;
      overflow: hidden;
    }

    .feature-card::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 4px;
      background: linear-gradient(90deg, #667eea, #764ba2);
      transform: scaleX(0);
      transition: transform 0.3s ease;
    }

    .feature-card:hover::before {
      transform: scaleX(1);
    }

    .feature-card:hover {
      transform: translateY(-10px);
      box-shadow: 0 20px 40px rgba(0,0,0,0.15);
    }

    .feature-card.employees::before { background: linear-gradient(90deg, #667eea, #764ba2); }
    .feature-card.departments::before { background: linear-gradient(90deg, #f093fb, #f5576c); }
    .feature-card.ratings::before { background: linear-gradient(90deg, #4facfe, #00f2fe); }
    .feature-card.analytics::before { background: linear-gradient(90deg, #43e97b, #38f9d7); }

    .card-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 15px;
    }

    .card-header h3 {
      font-size: 1.3rem;
      font-weight: 700;
      color: #333;
      margin: 0;
    }

    .card-badge {
      background: linear-gradient(135deg, #667eea, #764ba2);
      color: white;
      padding: 4px 12px;
      border-radius: 12px;
      font-size: 0.7rem;
      font-weight: 600;
      text-transform: uppercase;
    }

    .feature-card p {
      color: #666;
      line-height: 1.6;
      margin-bottom: 20px;
    }

    .feature-list {
      margin-bottom: 25px;
    }

    .feature-item {
      display: flex;
      align-items: center;
      margin-bottom: 8px;
      color: #555;
      font-size: 0.9rem;
    }

    .feature-btn {
      background: linear-gradient(135deg, #667eea, #764ba2);
      color: white;
      border: none;
      padding: 12px 25px;
      border-radius: 25px;
      cursor: pointer;
      font-weight: 600;
      transition: all 0.3s ease;
      width: 100%;
    }

    .feature-btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 25px rgba(102,126,234,0.3);
    }

    .recent-activity {
      max-width: 800px;
      margin: 0 auto;
      padding: 40px 20px;
    }

    .recent-activity h3 {
      color: white;
      text-align: center;
      margin-bottom: 30px;
      font-size: 1.5rem;
    }

    .activity-list {
      background: rgba(255,255,255,0.95);
      border-radius: 20px;
      padding: 25px;
      backdrop-filter: blur(20px);
    }

    .activity-item {
      display: flex;
      align-items: center;
      gap: 15px;
      padding: 15px 0;
      border-bottom: 1px solid #eee;
    }

    .activity-item:last-child {
      border-bottom: none;
    }

    .activity-icon {
      font-size: 1.5rem;
      width: 40px;
      height: 40px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: #f8f9fa;
      border-radius: 10px;
    }

    .activity-content {
      flex: 1;
    }

    .activity-content p {
      margin: 0;
      color: #333;
    }

    .activity-time {
      font-size: 0.8rem;
      color: #666;
    }

    @media (max-width: 768px) {
      .header-section h1 {
        font-size: 2.5rem;
      }
      
      .stats-section {
        grid-template-columns: repeat(2, 1fr);
        gap: 15px;
      }
      
      .feature-grid {
        grid-template-columns: 1fr;
        gap: 20px;
      }
      
      .actions-section {
        flex-direction: column;
        align-items: center;
      }
    }
  `]
})
export class UsersComponent {

  // Action methods for top buttons
  addEmployee(): void {
    console.log('Adding new employee...');
    alert('Add Employee functionality - Full access enabled for ALL role');
  }

  manageDepartments(): void {
    console.log('Managing departments...');
    alert('Manage Departments functionality - Full access enabled for ALL role');
  }

  viewReports(): void {
    console.log('Viewing reports...');
    alert('View Reports functionality - Full access enabled for ALL role');
  }

  bulkActions(): void {
    console.log('Bulk actions...');
    alert('Bulk Actions functionality - Full access enabled for ALL role');
  }

  // Action methods for feature cards
  manageEmployees(): void {
    console.log('Managing employees...');
    alert('Employee Management:\n\n✓ Create new employees\n✓ Edit employee profiles\n✓ Assign roles and permissions\n✓ Manage contact information\n✓ Handle terminations\n\nAll actions available with ALL role!');
  }

  viewRatings(): void {
    console.log('Viewing ratings...');
    alert('Performance Ratings:\n\n✓ Conduct performance reviews\n✓ Set and track goals\n✓ Provide feedback\n✓ Plan career growth\n✓ Export rating reports\n\nAll actions available with ALL role!');
  }

  viewAnalytics(): void {
    console.log('Viewing analytics...');
    alert('HR Analytics:\n\n✓ Workforce trend analysis\n✓ Productivity metrics\n✓ Turnover analysis\n✓ Cost optimization\n✓ Custom reports\n\nAll actions available with ALL role!');
  }
}
