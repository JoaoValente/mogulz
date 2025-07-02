import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';

export interface CompanyInfo {
  id: number;
  name: string;
  description: string;
  industry: string;
  founded: string;
  employees_count: number;
  revenue?: string;
  website?: string;
  address: string;
  phone: string;
  email: string;
  logo_url?: string;
}

export interface CompanyStats {
  total_employees: number;
  departments: number;
  active_projects: number;
  monthly_revenue: number;
  growth_rate: number;
}

@Component({
  selector: 'app-company',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  template: `
    <div class="company-container">
      <div class="header-section">
        <div class="header-content">
          <div class="company-logo-wrapper">
            <div class="company-logo">
              <span class="logo-text">{{getCompanyInitials()}}</span>
            </div>
          </div>
          <div class="company-header-info">
            <h1>{{companyInfo.name}}</h1>
            <p class="company-tagline">{{companyInfo.description}}</p>
            <div class="company-meta">
              <span class="meta-item">🏭 {{companyInfo.industry}}</span>
              <span class="meta-item">📅 Founded {{companyInfo.founded}}</span>
              <span class="meta-item">👥 {{companyInfo.employees_count}} employees</span>
            </div>
          </div>
          <div class="header-actions">
            <button class="action-btn primary" (click)="editCompanyInfo()">
              <span class="btn-icon">✏️</span>
              Edit Profile
            </button>
            <button class="action-btn">
              <span class="btn-icon">📊</span>
              View Analytics
            </button>
          </div>
        </div>
      </div>

      <div class="stats-grid">
        <div class="stat-card employees">
          <div class="stat-icon">👥</div>
          <div class="stat-content">
            <h3>{{companyStats.total_employees}}</h3>
            <p>Total Employees</p>
            <div class="stat-trend positive">
              <span class="trend-icon">📈</span>
              <span>+12% this quarter</span>
            </div>
          </div>
        </div>
        <div class="stat-card departments">
          <div class="stat-icon">🏢</div>
          <div class="stat-content">
            <h3>{{companyStats.departments}}</h3>
            <p>Departments</p>
            <div class="stat-trend neutral">
              <span class="trend-icon">➖</span>
              <span>Stable structure</span>
            </div>
          </div>
        </div>
        <div class="stat-card projects">
          <div class="stat-icon">🚀</div>
          <div class="stat-content">
            <h3>{{companyStats.active_projects}}</h3>
            <p>Active Projects</p>
            <div class="stat-trend positive">
              <span class="trend-icon">🔥</span>
              <span>High activity</span>
            </div>
          </div>
        </div>
        <div class="stat-card revenue">
          <div class="stat-icon">💰</div>
          <div class="stat-content">
            <h3>\${{formatCurrency(companyStats.monthly_revenue)}}</h3>
            <p>Monthly Revenue</p>
            <div class="stat-trend positive">
              <span class="trend-icon">📈</span>
              <span>{{companyStats.growth_rate}}% growth</span>
            </div>
          </div>
        </div>
      </div>

      <div class="main-content">
        <div class="navigation-tabs">
          <button 
            class="nav-tab" 
            [class.active]="activeTab === 'profile'" 
            (click)="activeTab = 'profile'"
          >
            <span class="tab-icon">🏢</span>
            <span class="tab-label">Company Profile</span>
          </button>
          <button 
            class="nav-tab" 
            [class.active]="activeTab === 'stats'" 
            (click)="activeTab = 'stats'"
          >
            <span class="tab-icon">📊</span>
            <span class="tab-label">Statistics & Analytics</span>
          </button>
          <button 
            class="nav-tab" 
            [class.active]="activeTab === 'settings'" 
            (click)="activeTab = 'settings'"
          >
            <span class="tab-icon">⚙️</span>
            <span class="tab-label">Company Settings</span>
          </button>
        </div>

        <!-- Company Profile Tab -->
        <div class="tab-panel" *ngIf="activeTab === 'profile'">
          <div class="profile-section">
            <div class="section-header">
              <h2>Company Profile</h2>
              <button class="edit-btn" (click)="toggleEditMode()">
                <span class="btn-icon">{{editMode ? '💾' : '✏️'}}</span>
                {{editMode ? 'Save Changes' : 'Edit Profile'}}
              </button>
            </div>

            <div class="profile-grid">
              <div class="profile-card basic-info">
                <div class="card-header">
                  <h3>Basic Information</h3>
                  <div class="info-status verified">✓ Verified</div>
                </div>
                <div class="info-grid">
                  <div class="info-item">
                    <label>Company Name</label>
                    <input 
                      type="text" 
                      [value]="companyInfo.name" 
                      [readonly]="!editMode"
                      [class.editable]="editMode"
                    >
                  </div>
                  <div class="info-item">
                    <label>Industry</label>
                    <input 
                      type="text" 
                      [value]="companyInfo.industry" 
                      [readonly]="!editMode"
                      [class.editable]="editMode"
                    >
                  </div>
                  <div class="info-item full-width">
                    <label>Description</label>
                    <textarea 
                      [value]="companyInfo.description" 
                      [readonly]="!editMode"
                      [class.editable]="editMode"
                      rows="3"
                    ></textarea>
                  </div>
                  <div class="info-item">
                    <label>Founded</label>
                    <input 
                      type="text" 
                      [value]="companyInfo.founded" 
                      [readonly]="!editMode"
                      [class.editable]="editMode"
                    >
                  </div>
                  <div class="info-item">
                    <label>Website</label>
                    <input 
                      type="url" 
                      [value]="companyInfo.website" 
                      [readonly]="!editMode"
                      [class.editable]="editMode"
                    >
                  </div>
                </div>
              </div>

              <div class="profile-card contact-info">
                <div class="card-header">
                  <h3>Contact Information</h3>
                  <div class="info-status public">🌐 Public</div>
                </div>
                <div class="info-grid">
                  <div class="info-item full-width">
                    <label>Address</label>
                    <textarea 
                      [value]="companyInfo.address" 
                      [readonly]="!editMode"
                      [class.editable]="editMode"
                      rows="2"
                    ></textarea>
                  </div>
                  <div class="info-item">
                    <label>Phone</label>
                    <input 
                      type="tel" 
                      [value]="companyInfo.phone" 
                      [readonly]="!editMode"
                      [class.editable]="editMode"
                    >
                  </div>
                  <div class="info-item">
                    <label>Email</label>
                    <input 
                      type="email" 
                      [value]="companyInfo.email" 
                      [readonly]="!editMode"
                      [class.editable]="editMode"
                    >
                  </div>
                </div>
              </div>

              <div class="profile-card financial-info">
                <div class="card-header">
                  <h3>Financial Information</h3>
                  <div class="info-status private">🔒 Private</div>
                </div>
                <div class="info-grid">
                  <div class="info-item">
                    <label>Annual Revenue</label>
                    <input 
                      type="text" 
                      [value]="companyInfo.revenue" 
                      [readonly]="!editMode"
                      [class.editable]="editMode"
                      placeholder="e.g., $5M - $10M"
                    >
                  </div>
                  <div class="info-item">
                    <label>Employee Count</label>
                    <input 
                      type="number" 
                      [value]="companyInfo.employees_count" 
                      [readonly]="!editMode"
                      [class.editable]="editMode"
                    >
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Statistics Tab -->
        <div class="tab-panel" *ngIf="activeTab === 'stats'">
          <div class="stats-section">
            <div class="section-header">
              <h2>Company Analytics Dashboard</h2>
              <select class="period-selector">
                <option value="month">This Month</option>
                <option value="quarter">This Quarter</option>
                <option value="year">This Year</option>
              </select>
            </div>

            <div class="analytics-grid">
              <div class="analytics-card growth">
                <div class="card-header">
                  <h3>Growth Metrics</h3>
                  <span class="card-icon">📈</span>
                </div>
                <div class="metrics-list">
                  <div class="metric-item">
                    <span class="metric-label">Employee Growth</span>
                    <span class="metric-value positive">+15%</span>
                  </div>
                  <div class="metric-item">
                    <span class="metric-label">Revenue Growth</span>
                    <span class="metric-value positive">+{{companyStats.growth_rate}}%</span>
                  </div>
                  <div class="metric-item">
                    <span class="metric-label">Project Completion</span>
                    <span class="metric-value positive">+8%</span>
                  </div>
                </div>
              </div>

              <div class="analytics-card performance">
                <div class="card-header">
                  <h3>Performance Indicators</h3>
                  <span class="card-icon">🎯</span>
                </div>
                <div class="performance-indicators">
                  <div class="indicator">
                    <div class="indicator-header">
                      <span>Productivity</span>
                      <span class="indicator-value">87%</span>
                    </div>
                    <div class="progress-bar">
                      <div class="progress-fill" style="width: 87%"></div>
                    </div>
                  </div>
                  <div class="indicator">
                    <div class="indicator-header">
                      <span>Employee Satisfaction</span>
                      <span class="indicator-value">92%</span>
                    </div>
                    <div class="progress-bar">
                      <div class="progress-fill" style="width: 92%"></div>
                    </div>
                  </div>
                  <div class="indicator">
                    <div class="indicator-header">
                      <span>Client Retention</span>
                      <span class="indicator-value">94%</span>
                    </div>
                    <div class="progress-bar">
                      <div class="progress-fill" style="width: 94%"></div>
                    </div>
                  </div>
                </div>
              </div>

              <div class="analytics-card departments-breakdown">
                <div class="card-header">
                  <h3>Department Breakdown</h3>
                  <span class="card-icon">🏢</span>
                </div>
                <div class="department-list">
                  <div class="department-item" *ngFor="let dept of getDepartmentBreakdown()">
                    <div class="dept-info">
                      <span class="dept-name">{{dept.name}}</span>
                      <span class="dept-count">{{dept.count}} employees</span>
                    </div>
                    <div class="dept-percentage">{{dept.percentage}}%</div>
                  </div>
                </div>
              </div>

              <div class="analytics-card recent-activity">
                <div class="card-header">
                  <h3>Recent Company Activity</h3>
                  <span class="card-icon">📋</span>
                </div>
                <div class="activity-timeline">
                  <div class="activity-item" *ngFor="let activity of getRecentActivities()">
                    <div class="activity-icon">{{activity.icon}}</div>
                    <div class="activity-content">
                      <p class="activity-text">{{activity.text}}</p>
                      <span class="activity-time">{{activity.time}}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Settings Tab -->
        <div class="tab-panel" *ngIf="activeTab === 'settings'">
          <div class="settings-section">
            <div class="section-header">
              <h2>Company Settings</h2>
              <div class="settings-actions">
                <button class="action-btn">Export Data</button>
                <button class="action-btn danger">Reset Settings</button>
              </div>
            </div>

            <div class="settings-grid">
              <div class="settings-card preferences">
                <div class="card-header">
                  <h3>General Preferences</h3>
                  <span class="card-icon">⚙️</span>
                </div>
                <div class="settings-list">
                  <div class="setting-item">
                    <div class="setting-info">
                      <label>Timezone</label>
                      <p>Set your company's primary timezone</p>
                    </div>
                    <select class="setting-input">
                      <option>UTC-8 (Pacific Time)</option>
                      <option>UTC-5 (Eastern Time)</option>
                      <option>UTC+0 (GMT)</option>
                    </select>
                  </div>
                  <div class="setting-item">
                    <div class="setting-info">
                      <label>Date Format</label>
                      <p>Choose your preferred date display format</p>
                    </div>
                    <select class="setting-input">
                      <option>MM/DD/YYYY</option>
                      <option>DD/MM/YYYY</option>
                      <option>YYYY-MM-DD</option>
                    </select>
                  </div>
                  <div class="setting-item">
                    <div class="setting-info">
                      <label>Currency</label>
                      <p>Primary currency for financial displays</p>
                    </div>
                    <select class="setting-input">
                      <option>USD - US Dollar</option>
                      <option>EUR - Euro</option>
                      <option>GBP - British Pound</option>
                    </select>
                  </div>
                </div>
              </div>

              <div class="settings-card security">
                <div class="card-header">
                  <h3>Security Settings</h3>
                  <span class="card-icon">🔒</span>
                </div>
                <div class="settings-list">
                  <div class="setting-item toggle">
                    <div class="setting-info">
                      <label>Two-Factor Authentication</label>
                      <p>Require 2FA for all admin accounts</p>
                    </div>
                    <label class="toggle-switch">
                      <input type="checkbox" checked>
                      <span class="toggle-slider"></span>
                    </label>
                  </div>
                  <div class="setting-item toggle">
                    <div class="setting-info">
                      <label>Session Timeout</label>
                      <p>Auto-logout after 30 minutes of inactivity</p>
                    </div>
                    <label class="toggle-switch">
                      <input type="checkbox" checked>
                      <span class="toggle-slider"></span>
                    </label>
                  </div>
                  <div class="setting-item toggle">
                    <div class="setting-info">
                      <label>Login Notifications</label>
                      <p>Email notifications for new logins</p>
                    </div>
                    <label class="toggle-switch">
                      <input type="checkbox">
                      <span class="toggle-slider"></span>
                    </label>
                  </div>
                </div>
              </div>

              <div class="settings-card notifications">
                <div class="card-header">
                  <h3>Notification Settings</h3>
                  <span class="card-icon">🔔</span>
                </div>
                <div class="settings-list">
                  <div class="setting-item toggle">
                    <div class="setting-info">
                      <label>Email Notifications</label>
                      <p>Receive important updates via email</p>
                    </div>
                    <label class="toggle-switch">
                      <input type="checkbox" checked>
                      <span class="toggle-slider"></span>
                    </label>
                  </div>
                  <div class="setting-item toggle">
                    <div class="setting-info">
                      <label>Mobile Push Notifications</label>
                      <p>Push notifications to mobile devices</p>
                    </div>
                    <label class="toggle-switch">
                      <input type="checkbox" checked>
                      <span class="toggle-slider"></span>
                    </label>
                  </div>
                  <div class="setting-item toggle">
                    <div class="setting-info">
                      <label>Weekly Reports</label>
                      <p>Automated weekly summary reports</p>
                    </div>
                    <label class="toggle-switch">
                      <input type="checkbox">
                      <span class="toggle-slider"></span>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .company-container {
      min-height: 100vh;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      padding: 20px;
      animation: fadeIn 0.6s ease-out;
    }

    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(20px); }
      to { opacity: 1; transform: translateY(0); }
    }

    .header-section {
      background: rgba(255, 255, 255, 0.95);
      backdrop-filter: blur(10px);
      border-radius: 20px;
      padding: 30px;
      margin-bottom: 25px;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.1);
      border: 1px solid rgba(255, 255, 255, 0.2);
    }

    .header-content {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 20px;
    }

    .company-logo-wrapper {
      flex-shrink: 0;
    }

    .company-logo {
      width: 80px;
      height: 80px;
      background: linear-gradient(135deg, #667eea, #764ba2);
      border-radius: 16px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-size: 24px;
      font-weight: bold;
      box-shadow: 0 10px 30px rgba(102, 126, 234, 0.3);
      animation: pulse 2s infinite;
    }

    @keyframes pulse {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.05); }
    }

    .company-header-info {
      flex: 1;
      min-width: 300px;
    }

    .company-header-info h1 {
      font-size: 2.5rem;
      font-weight: 700;
      background: linear-gradient(135deg, #667eea, #764ba2);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      margin: 0 0 10px 0;
    }

    .company-tagline {
      font-size: 1.1rem;
      color: #666;
      margin: 0 0 15px 0;
      line-height: 1.6;
    }

    .company-meta {
      display: flex;
      gap: 20px;
      flex-wrap: wrap;
    }

    .meta-item {
      background: rgba(102, 126, 234, 0.1);
      padding: 8px 15px;
      border-radius: 20px;
      font-size: 0.9rem;
      color: #667eea;
      font-weight: 500;
    }

    .header-actions {
      display: flex;
      gap: 10px;
      flex-wrap: wrap;
    }

    .action-btn {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 12px 20px;
      border: none;
      border-radius: 12px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
      background: rgba(255, 255, 255, 0.8);
      color: #333;
      box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
    }

    .action-btn.primary {
      background: linear-gradient(135deg, #667eea, #764ba2);
      color: white;
    }

    .action-btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
    }

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 20px;
      margin-bottom: 25px;
    }

    .stat-card {
      background: rgba(255, 255, 255, 0.95);
      backdrop-filter: blur(10px);
      border-radius: 16px;
      padding: 25px;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
      border: 1px solid rgba(255, 255, 255, 0.2);
      transition: all 0.3s ease;
      position: relative;
      overflow: hidden;
    }

    .stat-card::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 4px;
      background: linear-gradient(135deg, #667eea, #764ba2);
    }

    .stat-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
    }

    .stat-card.employees::before { background: linear-gradient(135deg, #4facfe, #00f2fe); }
    .stat-card.departments::before { background: linear-gradient(135deg, #43e97b, #38f9d7); }
    .stat-card.projects::before { background: linear-gradient(135deg, #fa709a, #fee140); }
    .stat-card.revenue::before { background: linear-gradient(135deg, #a8edea, #fed6e3); }

    .stat-icon {
      font-size: 2.5rem;
      margin-bottom: 15px;
      filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.1));
    }

    .stat-content h3 {
      font-size: 2.2rem;
      font-weight: 700;
      margin: 0 0 5px 0;
      color: #2d3748;
    }

    .stat-content p {
      font-size: 1rem;
      color: #718096;
      margin: 0 0 10px 0;
      font-weight: 500;
    }

    .stat-trend {
      display: flex;
      align-items: center;
      gap: 5px;
      font-size: 0.85rem;
      font-weight: 600;
      padding: 4px 10px;
      border-radius: 12px;
      width: fit-content;
    }

    .stat-trend.positive {
      background: rgba(72, 187, 120, 0.1);
      color: #48bb78;
    }

    .stat-trend.neutral {
      background: rgba(160, 174, 192, 0.1);
      color: #a0aec0;
    }

    .main-content {
      background: rgba(255, 255, 255, 0.95);
      backdrop-filter: blur(10px);
      border-radius: 20px;
      overflow: hidden;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.1);
      border: 1px solid rgba(255, 255, 255, 0.2);
    }

    .navigation-tabs {
      display: flex;
      background: rgba(102, 126, 234, 0.05);
      border-bottom: 1px solid rgba(102, 126, 234, 0.1);
    }

    .nav-tab {
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      padding: 20px 15px;
      border: none;
      background: transparent;
      cursor: pointer;
      transition: all 0.3s ease;
      font-weight: 500;
      color: #718096;
      position: relative;
    }

    .nav-tab.active {
      color: #667eea;
      background: rgba(255, 255, 255, 0.8);
    }

    .nav-tab.active::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      height: 3px;
      background: linear-gradient(135deg, #667eea, #764ba2);
    }

    .nav-tab:hover:not(.active) {
      background: rgba(102, 126, 234, 0.1);
    }

    .tab-icon {
      font-size: 1.2rem;
    }

    .tab-panel {
      padding: 30px;
      animation: slideIn 0.4s ease-out;
    }

    @keyframes slideIn {
      from { opacity: 0; transform: translateX(20px); }
      to { opacity: 1; transform: translateX(0); }
    }

    .section-header {
      display: flex;
      justify-content: between;
      align-items: center;
      margin-bottom: 25px;
      padding-bottom: 15px;
      border-bottom: 2px solid rgba(102, 126, 234, 0.1);
    }

    .section-header h2 {
      font-size: 1.8rem;
      font-weight: 700;
      color: #2d3748;
      margin: 0;
    }

    .edit-btn {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 10px 18px;
      background: linear-gradient(135deg, #667eea, #764ba2);
      color: white;
      border: none;
      border-radius: 10px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
      box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
    }

    .edit-btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 25px rgba(102, 126, 234, 0.4);
    }

    .profile-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
      gap: 25px;
    }

    .profile-card {
      background: rgba(247, 250, 252, 0.8);
      border: 1px solid rgba(226, 232, 240, 0.8);
      border-radius: 16px;
      padding: 25px;
      box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
      transition: all 0.3s ease;
    }

    .profile-card:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
    }

    .card-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 20px;
      padding-bottom: 15px;
      border-bottom: 1px solid rgba(226, 232, 240, 0.6);
    }

    .card-header h3 {
      font-size: 1.3rem;
      font-weight: 600;
      color: #2d3748;
      margin: 0;
    }

    .info-status {
      padding: 4px 12px;
      border-radius: 20px;
      font-size: 0.8rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .info-status.verified {
      background: rgba(72, 187, 120, 0.1);
      color: #48bb78;
    }

    .info-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 20px;
    }

    .info-item.full-width {
      grid-column: 1 / -1;
    }

    .info-item label {
      display: block;
      font-weight: 600;
      color: #4a5568;
      margin-bottom: 8px;
      font-size: 0.9rem;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .info-item input,
    .info-item textarea {
      width: 100%;
      padding: 12px 15px;
      border: 2px solid #e2e8f0;
      border-radius: 10px;
      font-size: 1rem;
      background: rgba(255, 255, 255, 0.8);
      transition: all 0.3s ease;
      resize: vertical;
    }

    .info-item input.editable,
    .info-item textarea.editable {
      border-color: #667eea;
      background: white;
      box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
    }

    .info-item input:focus,
    .info-item textarea:focus {
      outline: none;
      border-color: #667eea;
      box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
    }

    .btn {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 12px 20px;
      border: none;
      border-radius: 10px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
      text-decoration: none;
      font-size: 0.95rem;
    }

    .btn-primary {
      background: linear-gradient(135deg, #667eea, #764ba2);
      color: white;
      box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
    }

    .btn-secondary {
      background: rgba(160, 174, 192, 0.2);
      color: #4a5568;
      border: 1px solid #cbd5e0;
    }

    .btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
    }

    .btn:disabled {
      opacity: 0.6;
      cursor: not-allowed;
      transform: none;
    }

    @media (max-width: 768px) {
      .company-container {
        padding: 15px;
      }
      
      .header-content {
        flex-direction: column;
        text-align: center;
      }
      
      .company-meta {
        justify-content: center;
      }
      
      .navigation-tabs {
        flex-direction: column;
      }
      
      .nav-tab {
        justify-content: flex-start;
        padding: 15px 20px;
      }
      
      .stats-grid {
        grid-template-columns: 1fr;
      }
      
      .profile-grid {
        grid-template-columns: 1fr;
      }
      
      .info-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class CompanyComponent implements OnInit {
  activeTab: string = 'profile';
  editMode: boolean = false;
  canEdit: boolean = true; // Based on user role
  
  companyInfo: CompanyInfo = {
    id: 1,
    name: 'Mogulz Corp',
    description: 'A leading technology company focused on innovative solutions for enterprise management and social networking.',
    industry: 'Technology',
    founded: '2020',
    employees_count: 55,
    website: 'https://www.mogulz.com',
    address: '123 Tech Street, San Francisco, CA 94105',
    phone: '+1 (555) 123-4567',
    email: 'info@mogulz.com'
  };

  companyStats: CompanyStats = {
    total_employees: 55,
    departments: 4,
    active_projects: 12,
    monthly_revenue: 150000,
    growth_rate: 15.5
  };

  settings = {
    publicProfile: true,
    allowJobApplications: true,
    emailNotifications: true,
    weeklyReports: false
  };

  companyForm: FormGroup;

  constructor(
    private authService: AuthService,
    private fb: FormBuilder
  ) {
    this.companyForm = this.fb.group({
      name: [this.companyInfo.name, Validators.required],
      industry: [this.companyInfo.industry, Validators.required],
      founded: [this.companyInfo.founded],
      website: [this.companyInfo.website],
      description: [this.companyInfo.description],
      email: [this.companyInfo.email, [Validators.required, Validators.email]],
      phone: [this.companyInfo.phone],
      address: [this.companyInfo.address]
    });
  }

  ngOnInit() {
    this.loadCompanyData();
    this.loadCompanyStats();
  }

  loadCompanyData() {
    // TODO: Replace with actual API call
    console.log('Loading company data...');
  }

  loadCompanyStats() {
    // TODO: Replace with actual API call
    console.log('Loading company statistics...');
  }

  getCompanyInitials(): string {
    return this.companyInfo.name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
  }

  formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-US', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  }

  editCompanyInfo() {
    this.editMode = true;
  }

  toggleEditMode() {
    this.editMode = !this.editMode;
    if (!this.editMode) {
      this.companyForm.patchValue(this.companyInfo);
    }
  }

  saveCompanyInfo() {
    if (this.companyForm.valid) {
      this.companyInfo = { ...this.companyInfo, ...this.companyForm.value };
      this.editMode = false;
      // TODO: Replace with actual API call
      console.log('Saving company info:', this.companyInfo);
    }
  }

  cancelEdit() {
    this.editMode = false;
    this.companyForm.patchValue(this.companyInfo);
  }

  saveSettings() {
    // TODO: Replace with actual API call
    console.log('Saving settings:', this.settings);
  }

  onLogoUpload(event: any) {
    const file = event.target.files[0];
    if (file) {
      // TODO: Implement file upload logic
      console.log('Uploading logo:', file);
    }
  }

  getDepartmentBreakdown() {
    return [
      { name: 'Engineering', count: 25, percentage: 45 },
      { name: 'Sales', count: 15, percentage: 27 },
      { name: 'Marketing', count: 10, percentage: 18 },
      { name: 'HR', count: 5, percentage: 10 }
    ];
  }

  getRecentActivities() {
    return [
      { action: 'New hire: John Smith', time: '2 hours ago', icon: '👤', text: 'New hire: John Smith' },
      { action: 'Updated company policy', time: '1 day ago', icon: '📋', text: 'Updated company policy' },
      { action: 'Quarterly meeting scheduled', time: '3 days ago', icon: '📅', text: 'Quarterly meeting scheduled' }
    ];
  }
}
