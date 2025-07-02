import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

export interface Employee {
  id: number;
  name: string;
  position: string;
  department: string;
  email: string;
}

export interface SalaryRecord {
  id: number;
  employee_id: number;
  employee_name: string;
  base_salary: number;
  bonus: number;
  deductions: number;
  net_salary: number;
  pay_period: string;
  status: 'pending' | 'processed' | 'paid';
  created_at: string;
}

export interface PayrollSummary {
  total_employees: number;
  total_gross_pay: number;
  total_deductions: number;
  total_net_pay: number;
  average_salary: number;
}

@Component({
  selector: 'app-salaries',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  template: `
    <div class="salaries-container">
      <!-- Header Section -->
      <div class="header-section">
        <div class="header-content">
          <div class="icon-wrapper">
            <div class="salary-icon">💰</div>
          </div>
          <h1>Salary Management</h1>
          <p>Comprehensive payroll and compensation management system</p>
        </div>
        <div class="header-actions">
          <button class="action-btn primary" (click)="showNewSalaryForm = true">
            <span class="btn-icon">➕</span>
            New Salary Record
          </button>
          <button class="action-btn secondary" (click)="exportData()">
            <span class="btn-icon">📊</span>
            Export Report
          </button>
        </div>
      </div>

      <!-- Analytics Dashboard -->
      <div class="analytics-section">
        <div class="metric-card">
          <div class="metric-icon employees">👥</div>
          <div class="metric-content">
            <span class="metric-label">Total Employees</span>
            <h3>{{payrollSummary.total_employees}}</h3>
            <span class="metric-change positive">+5 this month</span>
          </div>
        </div>

        <div class="metric-card">
          <div class="metric-icon gross">💵</div>
          <div class="metric-content">
            <span class="metric-label">Gross Payroll</span>
            <h3>\${{formatCurrency(payrollSummary.total_gross_pay)}}</h3>
            <span class="metric-change positive">+12% from last month</span>
          </div>
        </div>

        <div class="metric-card">
          <div class="metric-icon deductions">📉</div>
          <div class="metric-content">
            <span class="metric-label">Total Deductions</span>
            <h3>\${{formatCurrency(payrollSummary.total_deductions)}}</h3>
            <span class="metric-change neutral">2% of gross</span>
          </div>
        </div>

        <div class="metric-card">
          <div class="metric-icon net">💎</div>
          <div class="metric-content">
            <span class="metric-label">Net Payroll</span>
            <h3>\${{formatCurrency(payrollSummary.total_net_pay)}}</h3>
            <span class="metric-change positive">Ready to pay</span>
          </div>
        </div>
      </div>

      <!-- Filters Section -->
      <div class="filters-section">
        <div class="filter-group">
          <label for="department-filter">Department</label>
          <select id="department-filter" [(ngModel)]="selectedDepartment" (change)="applyFilters()">
            <option value="">All Departments</option>
            <option value="Engineering">Engineering</option>
            <option value="Marketing">Marketing</option>
            <option value="Sales">Sales</option>
            <option value="HR">Human Resources</option>
            <option value="Finance">Finance</option>
          </select>
        </div>

        <div class="filter-group">
          <label for="status-filter">Status</label>
          <select id="status-filter" [(ngModel)]="selectedStatus" (change)="applyFilters()">
            <option value="">All Statuses</option>
            <option value="pending">Pending</option>
            <option value="processed">Processed</option>
            <option value="paid">Paid</option>
          </select>
        </div>

        <div class="filter-group">
          <label for="period-filter">Pay Period</label>
          <select id="period-filter" [(ngModel)]="selectedPayPeriod" (change)="applyFilters()">
            <option value="">All Periods</option>
            <option value="2024-01">January 2024</option>
            <option value="2024-02">February 2024</option>
            <option value="2024-03">March 2024</option>
          </select>
        </div>

        <div class="search-group">
          <input 
            type="text" 
            placeholder="Search employees..." 
            [(ngModel)]="searchTerm"
            (input)="applyFilters()"
            class="search-input"
          >
          <span class="search-icon">🔍</span>
        </div>
      </div>

      <!-- Salary Records Table -->
      <div class="table-section">
        <div class="table-header">
          <h2>Salary Records</h2>
          <div class="table-controls">
            <button class="control-btn" (click)="refreshData()">
              <span class="btn-icon">🔄</span>
              Refresh
            </button>
            <div class="pagination-info">
              Showing {{getStartIndex()}} - {{getEndIndex()}} of {{getFilteredRecords().length}} records
            </div>
          </div>
        </div>

        <div class="table-wrapper">
          <table class="data-table">
            <thead>
              <tr>
                <th (click)="sortBy('employee_name')" [class.sorted]="sortField === 'employee_name'">
                  Employee
                  <span class="sort-indicator" *ngIf="sortField === 'employee_name'">
                    {{sortDirection === 'asc' ? '↑' : '↓'}}
                  </span>
                </th>
                <th (click)="sortBy('base_salary')" [class.sorted]="sortField === 'base_salary'">
                  Base Salary
                  <span class="sort-indicator" *ngIf="sortField === 'base_salary'">
                    {{sortDirection === 'asc' ? '↑' : '↓'}}
                  </span>
                </th>
                <th (click)="sortBy('bonus')" [class.sorted]="sortField === 'bonus'">
                  Bonus
                  <span class="sort-indicator" *ngIf="sortField === 'bonus'">
                    {{sortDirection === 'asc' ? '↑' : '↓'}}
                  </span>
                </th>
                <th (click)="sortBy('deductions')" [class.sorted]="sortField === 'deductions'">
                  Deductions
                  <span class="sort-indicator" *ngIf="sortField === 'deductions'">
                    {{sortDirection === 'asc' ? '↑' : '↓'}}
                  </span>
                </th>
                <th (click)="sortBy('net_salary')" [class.sorted]="sortField === 'net_salary'">
                  Net Salary
                  <span class="sort-indicator" *ngIf="sortField === 'net_salary'">
                    {{sortDirection === 'asc' ? '↑' : '↓'}}
                  </span>
                </th>
                <th (click)="sortBy('pay_period')" [class.sorted]="sortField === 'pay_period'">
                  Pay Period
                  <span class="sort-indicator" *ngIf="sortField === 'pay_period'">
                    {{sortDirection === 'asc' ? '↑' : '↓'}}
                  </span>
                </th>
                <th (click)="sortBy('status')" [class.sorted]="sortField === 'status'">
                  Status
                  <span class="sort-indicator" *ngIf="sortField === 'status'">
                    {{sortDirection === 'asc' ? '↑' : '↓'}}
                  </span>
                </th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let record of getPaginatedRecords(); trackBy: trackByRecordId" 
                  class="table-row"
                  [class.highlight]="record.status === 'pending'">
                <td>
                  <div class="employee-cell">
                    <div class="employee-avatar">{{getEmployeeInitials(record.employee_name)}}</div>
                    <div class="employee-details">
                      <span class="employee-name">{{record.employee_name}}</span>
                      <span class="employee-id">ID: {{record.employee_id}}</span>
                    </div>
                  </div>
                </td>
                <td class="currency">\${{formatCurrency(record.base_salary)}}</td>
                <td class="currency bonus">\${{formatCurrency(record.bonus)}}</td>
                <td class="currency deduction">\${{formatCurrency(record.deductions)}}</td>
                <td class="currency net-pay">\${{formatCurrency(record.net_salary)}}</td>
                <td>{{formatPayPeriod(record.pay_period)}}</td>
                <td>
                  <span class="status-badge" [class]="'status-' + record.status">
                    {{getStatusDisplay(record.status)}}
                  </span>
                </td>
                <td>
                  <div class="action-buttons">
                    <button class="action-btn-small edit" (click)="editRecord(record)" title="Edit">
                      ✏️
                    </button>
                    <button class="action-btn-small view" (click)="viewRecord(record)" title="View Details">
                      👁️
                    </button>
                    <button class="action-btn-small delete" (click)="deleteRecord(record.id)" title="Delete">
                      🗑️
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Pagination -->
        <div class="pagination-section">
          <div class="pagination-info">
            <span>Show</span>
            <select [(ngModel)]="itemsPerPage" (change)="onPageSizeChange()">
              <option value="5">5</option>
              <option value="10">10</option>
              <option value="25">25</option>
              <option value="50">50</option>
            </select>
            <span>items per page</span>
          </div>

          <div class="pagination-controls">
            <button 
              class="pagination-btn" 
              [disabled]="currentPage === 1"
              (click)="goToPage(currentPage - 1)">
              ← Previous
            </button>
            
            <div class="pagination-numbers">
              <span 
                *ngFor="let page of getPageNumbers()" 
                class="page-number"
                [class.active]="page === currentPage"
                (click)="goToPage(page)">
                {{page}}
              </span>
            </div>
            
            <button 
              class="pagination-btn" 
              [disabled]="currentPage === getTotalPages()"
              (click)="goToPage(currentPage + 1)">
              Next →
            </button>
          </div>
        </div>
      </div>

      <!-- New Salary Form Modal -->
      <div class="modal-overlay" *ngIf="showNewSalaryForm" (click)="closeModal()">
        <div class="modal-content" (click)="$event.stopPropagation()">
          <div class="modal-header">
            <h2>{{editMode ? 'Edit' : 'New'}} Salary Record</h2>
            <button class="close-btn" (click)="closeModal()">×</button>
          </div>
          
          <form [formGroup]="salaryForm" (ngSubmit)="saveSalaryRecord()" class="salary-form">
            <div class="form-row">
              <div class="form-group">
                <label for="employee-select">Employee</label>
                <select id="employee-select" formControlName="employee_id" [disabled]="editMode">
                  <option value="">Select Employee</option>
                  <option *ngFor="let emp of employees" [value]="emp.id">
                    {{emp.name}} - {{emp.position}}
                  </option>
                </select>
              </div>
              
              <div class="form-group">
                <label for="pay-period">Pay Period</label>
                <input type="month" id="pay-period" formControlName="pay_period">
              </div>
            </div>

            <div class="form-row">
              <div class="form-group">
                <label for="base-salary">Base Salary</label>
                <input type="number" id="base-salary" formControlName="base_salary" placeholder="0.00">
              </div>
              
              <div class="form-group">
                <label for="bonus">Bonus</label>
                <input type="number" id="bonus" formControlName="bonus" placeholder="0.00">
              </div>
            </div>

            <div class="form-row">
              <div class="form-group">
                <label for="deductions">Deductions</label>
                <input type="number" id="deductions" formControlName="deductions" placeholder="0.00">
              </div>
              
              <div class="form-group">
                <label for="status">Status</label>
                <select id="status" formControlName="status">
                  <option value="pending">Pending</option>
                  <option value="processed">Processed</option>
                  <option value="paid">Paid</option>
                </select>
              </div>
            </div>

            <div class="calculated-section">
              <div class="calculation-display">
                <h3>Net Salary: \${{calculateNetSalary() | number:'1.2-2'}}</h3>
                <small>Base + Bonus - Deductions</small>
              </div>
            </div>

            <div class="form-actions">
              <button type="button" class="btn secondary" (click)="closeModal()">Cancel</button>
              <button type="submit" class="btn primary" [disabled]="!salaryForm.valid">
                {{editMode ? 'Update' : 'Create'}} Record
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .salaries-container {
      padding: 2rem;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      min-height: 100vh;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    }

    .header-section {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 2rem;
      background: rgba(255, 255, 255, 0.1);
      backdrop-filter: blur(10px);
      border-radius: 20px;
      padding: 2rem;
      border: 1px solid rgba(255, 255, 255, 0.2);
    }

    .header-content {
      display: flex;
      align-items: center;
      gap: 1.5rem;
    }

    .icon-wrapper {
      background: linear-gradient(135deg, #FFD700, #FFA500);
      border-radius: 20px;
      padding: 1rem;
      box-shadow: 0 8px 32px rgba(255, 215, 0, 0.3);
    }

    .salary-icon {
      font-size: 2rem;
      filter: drop-shadow(0 2px 4px rgba(0,0,0,0.2));
    }

    .header-content h1 {
      color: white;
      margin: 0;
      font-size: 2.5rem;
      font-weight: 700;
      background: linear-gradient(45deg, #fff, #f0f0f0);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .header-content p {
      color: rgba(255, 255, 255, 0.8);
      margin: 0.5rem 0 0;
      font-size: 1.1rem;
    }

    .header-actions {
      display: flex;
      gap: 1rem;
    }

    .action-btn {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.75rem 1.5rem;
      border: none;
      border-radius: 12px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
      font-size: 0.9rem;
    }

    .action-btn.primary {
      background: linear-gradient(135deg, #4CAF50, #45a049);
      color: white;
      box-shadow: 0 4px 15px rgba(76, 175, 80, 0.3);
    }

    .action-btn.secondary {
      background: rgba(255, 255, 255, 0.1);
      color: white;
      border: 1px solid rgba(255, 255, 255, 0.3);
    }

    .action-btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 25px rgba(0,0,0,0.15);
    }

    .analytics-section {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 1.5rem;
      margin-bottom: 2rem;
    }

    .metric-card {
      background: rgba(255, 255, 255, 0.1);
      backdrop-filter: blur(10px);
      border-radius: 20px;
      padding: 1.5rem;
      border: 1px solid rgba(255, 255, 255, 0.2);
      display: flex;
      align-items: center;
      gap: 1rem;
      transition: all 0.3s ease;
    }

    .metric-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 10px 30px rgba(0,0,0,0.2);
      background: rgba(255, 255, 255, 0.15);
    }

    .metric-icon {
      width: 60px;
      height: 60px;
      border-radius: 15px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.5rem;
    }

    .metric-icon.employees {
      background: linear-gradient(135deg, #667eea, #764ba2);
    }

    .metric-icon.gross {
      background: linear-gradient(135deg, #f093fb, #f5576c);
    }

    .metric-icon.deductions {
      background: linear-gradient(135deg, #4facfe, #00f2fe);
    }

    .metric-icon.net {
      background: linear-gradient(135deg, #43e97b, #38f9d7);
    }

    .metric-content {
      flex: 1;
    }

    .metric-label {
      color: rgba(255, 255, 255, 0.8);
      font-size: 0.9rem;
      display: block;
      margin-bottom: 0.5rem;
    }

    .metric-content h3 {
      color: white;
      margin: 0;
      font-size: 2rem;
      font-weight: 700;
    }

    .metric-change {
      font-size: 0.8rem;
      display: block;
      margin-top: 0.25rem;
    }

    .metric-change.positive {
      color: #4ade80;
    }

    .metric-change.negative {
      color: #f87171;
    }

    .metric-change.neutral {
      color: rgba(255, 255, 255, 0.6);
    }

    .filters-section {
      background: rgba(255, 255, 255, 0.1);
      backdrop-filter: blur(10px);
      border-radius: 20px;
      padding: 1.5rem;
      margin-bottom: 2rem;
      border: 1px solid rgba(255, 255, 255, 0.2);
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 1rem;
      align-items: end;
    }

    .filter-group {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }

    .filter-group label {
      color: rgba(255, 255, 255, 0.9);
      font-weight: 600;
      font-size: 0.9rem;
    }

    .filter-group select,
    .search-input {
      padding: 0.75rem;
      border: 1px solid rgba(255, 255, 255, 0.3);
      border-radius: 10px;
      background: rgba(255, 255, 255, 0.1);
      color: white;
      font-size: 0.9rem;
    }

    .filter-group select option {
      background: #333;
      color: white;
    }

    .search-group {
      position: relative;
    }

    .search-input {
      width: 100%;
      padding-right: 2.5rem;
    }

    .search-icon {
      position: absolute;
      right: 0.75rem;
      top: 50%;
      transform: translateY(-50%);
      color: rgba(255, 255, 255, 0.6);
    }

    .table-section {
      background: rgba(255, 255, 255, 0.1);
      backdrop-filter: blur(10px);
      border-radius: 20px;
      border: 1px solid rgba(255, 255, 255, 0.2);
      overflow: hidden;
    }

    .table-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 1.5rem;
      border-bottom: 1px solid rgba(255, 255, 255, 0.2);
    }

    .table-header h2 {
      color: white;
      margin: 0;
      font-size: 1.5rem;
    }

    .table-controls {
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    .control-btn {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.5rem 1rem;
      background: rgba(255, 255, 255, 0.1);
      border: 1px solid rgba(255, 255, 255, 0.3);
      border-radius: 8px;
      color: white;
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .control-btn:hover {
      background: rgba(255, 255, 255, 0.2);
    }

    .pagination-info {
      color: rgba(255, 255, 255, 0.8);
      font-size: 0.9rem;
    }

    .table-wrapper {
      overflow-x: auto;
    }

    .data-table {
      width: 100%;
      border-collapse: collapse;
    }

    .data-table th {
      background: rgba(255, 255, 255, 0.1);
      color: white;
      padding: 1rem;
      text-align: left;
      font-weight: 600;
      cursor: pointer;
      transition: background-color 0.3s ease;
      position: relative;
    }

    .data-table th:hover {
      background: rgba(255, 255, 255, 0.2);
    }

    .data-table th.sorted {
      background: rgba(255, 255, 255, 0.2);
    }

    .sort-indicator {
      margin-left: 0.5rem;
      font-size: 0.8rem;
    }

    .data-table td {
      padding: 1rem;
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
      color: white;
    }

    .table-row:hover {
      background: rgba(255, 255, 255, 0.05);
    }

    .table-row.highlight {
      background: rgba(255, 193, 7, 0.2);
    }

    .employee-cell {
      display: flex;
      align-items: center;
      gap: 0.75rem;
    }

    .employee-avatar {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      background: linear-gradient(135deg, #667eea, #764ba2);
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-weight: 600;
      font-size: 0.9rem;
    }

    .employee-details {
      display: flex;
      flex-direction: column;
    }

    .employee-name {
      font-weight: 600;
      color: white;
    }

    .employee-id {
      font-size: 0.8rem;
      color: rgba(255, 255, 255, 0.6);
    }

    .currency {
      font-weight: 600;
      font-family: 'Courier New', monospace;
    }

    .currency.bonus {
      color: #4ade80;
    }

    .currency.deduction {
      color: #f87171;
    }

    .currency.net-pay {
      color: #60a5fa;
      font-size: 1.1rem;
    }

    .status-badge {
      padding: 0.25rem 0.75rem;
      border-radius: 20px;
      font-size: 0.8rem;
      font-weight: 600;
      text-transform: uppercase;
    }

    .status-pending {
      background: rgba(255, 193, 7, 0.2);
      color: #ffc107;
      border: 1px solid #ffc107;
    }

    .status-processed {
      background: rgba(33, 150, 243, 0.2);
      color: #2196f3;
      border: 1px solid #2196f3;
    }

    .status-paid {
      background: rgba(76, 175, 80, 0.2);
      color: #4caf50;
      border: 1px solid #4caf50;
    }

    .action-buttons {
      display: flex;
      gap: 0.5rem;
    }

    .action-btn-small {
      padding: 0.5rem;
      border: none;
      border-radius: 6px;
      cursor: pointer;
      transition: all 0.3s ease;
      background: rgba(255, 255, 255, 0.1);
    }

    .action-btn-small:hover {
      transform: scale(1.1);
      background: rgba(255, 255, 255, 0.2);
    }

    .pagination-section {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 1.5rem;
      border-top: 1px solid rgba(255, 255, 255, 0.2);
    }

    .pagination-controls {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .pagination-btn {
      padding: 0.5rem 1rem;
      border: 1px solid rgba(255, 255, 255, 0.3);
      background: rgba(255, 255, 255, 0.1);
      color: white;
      border-radius: 8px;
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .pagination-btn:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    .pagination-btn:not(:disabled):hover {
      background: rgba(255, 255, 255, 0.2);
    }

    .pagination-numbers {
      display: flex;
      gap: 0.25rem;
    }

    .page-number {
      padding: 0.5rem 0.75rem;
      border-radius: 6px;
      cursor: pointer;
      color: rgba(255, 255, 255, 0.7);
      transition: all 0.3s ease;
    }

    .page-number.active {
      background: rgba(255, 255, 255, 0.2);
      color: white;
    }

    .page-number:hover {
      background: rgba(255, 255, 255, 0.1);
    }

    .modal-overlay {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0, 0, 0, 0.7);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 1000;
    }

    .modal-content {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      border-radius: 20px;
      width: 90%;
      max-width: 600px;
      max-height: 90vh;
      overflow-y: auto;
      border: 1px solid rgba(255, 255, 255, 0.2);
    }

    .modal-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 1.5rem;
      border-bottom: 1px solid rgba(255, 255, 255, 0.2);
    }

    .modal-header h2 {
      color: white;
      margin: 0;
    }

    .close-btn {
      background: none;
      border: none;
      color: white;
      font-size: 1.5rem;
      cursor: pointer;
      padding: 0.5rem;
      border-radius: 50%;
      transition: background-color 0.3s ease;
    }

    .close-btn:hover {
      background: rgba(255, 255, 255, 0.1);
    }

    .salary-form {
      padding: 1.5rem;
    }

    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
      margin-bottom: 1rem;
    }

    .form-group {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }

    .form-group label {
      color: white;
      font-weight: 600;
      font-size: 0.9rem;
    }

    .form-group input,
    .form-group select {
      padding: 0.75rem;
      border: 1px solid rgba(255, 255, 255, 0.3);
      border-radius: 10px;
      background: rgba(255, 255, 255, 0.1);
      color: white;
      font-size: 0.9rem;
    }

    .form-group input::placeholder {
      color: rgba(255, 255, 255, 0.5);
    }

    .calculated-section {
      background: rgba(255, 255, 255, 0.1);
      border-radius: 15px;
      padding: 1rem;
      margin: 1.5rem 0;
      text-align: center;
    }

    .calculation-display h3 {
      color: white;
      margin: 0;
      font-size: 1.5rem;
    }

    .calculation-display small {
      color: rgba(255, 255, 255, 0.7);
    }

    .form-actions {
      display: flex;
      gap: 1rem;
      justify-content: flex-end;
      margin-top: 1.5rem;
    }

    .btn {
      padding: 0.75rem 1.5rem;
      border: none;
      border-radius: 10px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .btn.primary {
      background: linear-gradient(135deg, #4CAF50, #45a049);
      color: white;
    }

    .btn.secondary {
      background: rgba(255, 255, 255, 0.1);
      color: white;
      border: 1px solid rgba(255, 255, 255, 0.3);
    }

    .btn:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    .btn:not(:disabled):hover {
      transform: translateY(-2px);
      box-shadow: 0 5px 15px rgba(0,0,0,0.2);
    }

    @media (max-width: 768px) {
      .salaries-container {
        padding: 1rem;
      }

      .header-section {
        flex-direction: column;
        gap: 1rem;
        text-align: center;
      }

      .analytics-section {
        grid-template-columns: 1fr;
      }

      .filters-section {
        grid-template-columns: 1fr;
      }

      .form-row {
        grid-template-columns: 1fr;
      }

      .pagination-section {
        flex-direction: column;
        gap: 1rem;
        text-align: center;
      }
    }
  `]
})
export class SalariesComponent implements OnInit {
  // Data properties
  employees: Employee[] = [];
  salaryRecords: SalaryRecord[] = [];
  payrollSummary: PayrollSummary = {
    total_employees: 0,
    total_gross_pay: 0,
    total_deductions: 0,
    total_net_pay: 0,
    average_salary: 0
  };

  // Filter and pagination properties
  selectedDepartment: string = '';
  selectedStatus: string = '';
  selectedPayPeriod: string = '';
  searchTerm: string = '';
  currentPage: number = 1;
  itemsPerPage: number = 10;
  sortField: string = 'employee_name';
  sortDirection: 'asc' | 'desc' = 'asc';

  // UI state properties
  showNewSalaryForm: boolean = false;
  editMode: boolean = false;
  currentEditId: number | null = null;

  // Form
  salaryForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.salaryForm = this.fb.group({
      employee_id: ['', Validators.required],
      base_salary: [0, [Validators.required, Validators.min(0)]],
      bonus: [0, Validators.min(0)],
      deductions: [0, Validators.min(0)],
      pay_period: ['', Validators.required],
      status: ['pending', Validators.required]
    });
  }

  ngOnInit() {
    this.loadEmployees();
    this.loadSalaryRecords();
    this.calculatePayrollSummary();
  }

  // Data loading methods
  loadEmployees() {
    this.employees = [
      { id: 1, name: 'John Doe', position: 'Software Engineer', department: 'Engineering', email: 'john@example.com' },
      { id: 2, name: 'Jane Smith', position: 'Product Manager', department: 'Marketing', email: 'jane@example.com' },
      { id: 3, name: 'Mike Johnson', position: 'Sales Representative', department: 'Sales', email: 'mike@example.com' }
    ];
  }

  loadSalaryRecords() {
    this.salaryRecords = [
      {
        id: 1,
        employee_id: 1,
        employee_name: 'John Doe',
        base_salary: 85000,
        bonus: 5000,
        deductions: 8500,
        net_salary: 81500,
        pay_period: '2024-03',
        status: 'paid',
        created_at: '2024-03-01'
      },
      {
        id: 2,
        employee_id: 2,
        employee_name: 'Jane Smith',
        base_salary: 95000,
        bonus: 7000,
        deductions: 9500,
        net_salary: 92500,
        pay_period: '2024-03',
        status: 'processed',
        created_at: '2024-03-01'
      }
    ];
  }

  calculatePayrollSummary() {
    const records = this.getFilteredRecords();
    this.payrollSummary = {
      total_employees: new Set(records.map(r => r.employee_id)).size,
      total_gross_pay: records.reduce((sum, r) => sum + r.base_salary + r.bonus, 0),
      total_deductions: records.reduce((sum, r) => sum + r.deductions, 0),
      total_net_pay: records.reduce((sum, r) => sum + r.net_salary, 0),
      average_salary: records.length > 0 ? records.reduce((sum, r) => sum + r.net_salary, 0) / records.length : 0
    };
  }

  // Filtering and sorting methods
  getFilteredRecords(): SalaryRecord[] {
    return this.salaryRecords.filter(record => {
      const matchesDepartment = !this.selectedDepartment || 
        this.employees.find(e => e.id === record.employee_id)?.department === this.selectedDepartment;
      const matchesStatus = !this.selectedStatus || record.status === this.selectedStatus;
      const matchesPeriod = !this.selectedPayPeriod || record.pay_period === this.selectedPayPeriod;
      const matchesSearch = !this.searchTerm || 
        record.employee_name.toLowerCase().includes(this.searchTerm.toLowerCase());
      
      return matchesDepartment && matchesStatus && matchesPeriod && matchesSearch;
    }).sort((a, b) => {
      const aVal = a[this.sortField as keyof SalaryRecord];
      const bVal = b[this.sortField as keyof SalaryRecord];
      const comparison = aVal < bVal ? -1 : aVal > bVal ? 1 : 0;
      return this.sortDirection === 'asc' ? comparison : -comparison;
    });
  }

  getPaginatedRecords(): SalaryRecord[] {
    const filtered = this.getFilteredRecords();
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    return filtered.slice(startIndex, startIndex + this.itemsPerPage);
  }

  applyFilters() {
    this.currentPage = 1;
    this.calculatePayrollSummary();
  }

  sortBy(field: string) {
    if (this.sortField === field) {
      this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortField = field;
      this.sortDirection = 'asc';
    }
  }

  // Pagination methods
  getTotalPages(): number {
    return Math.ceil(this.getFilteredRecords().length / this.itemsPerPage);
  }

  getPageNumbers(): number[] {
    const totalPages = this.getTotalPages();
    const pages = [];
    for (let i = 1; i <= totalPages; i++) {
      pages.push(i);
    }
    return pages;
  }

  goToPage(page: number) {
    if (page >= 1 && page <= this.getTotalPages()) {
      this.currentPage = page;
    }
  }

  onPageSizeChange() {
    this.currentPage = 1;
  }

  getStartIndex(): number {
    return (this.currentPage - 1) * this.itemsPerPage + 1;
  }

  getEndIndex(): number {
    const endIndex = this.currentPage * this.itemsPerPage;
    return Math.min(endIndex, this.getFilteredRecords().length);
  }

  // Form methods
  openNewSalaryForm() {
    this.editMode = false;
    this.currentEditId = null;
    this.salaryForm.reset({
      employee_id: '',
      base_salary: 0,
      bonus: 0,
      deductions: 0,
      pay_period: '',
      status: 'pending'
    });
    this.showNewSalaryForm = true;
  }

  editRecord(record: SalaryRecord) {
    this.editMode = true;
    this.currentEditId = record.id;
    this.salaryForm.patchValue({
      employee_id: record.employee_id,
      base_salary: record.base_salary,
      bonus: record.bonus,
      deductions: record.deductions,
      pay_period: record.pay_period,
      status: record.status
    });
    this.showNewSalaryForm = true;
  }

  saveSalaryRecord() {
    if (this.salaryForm.valid) {
      const formValue = this.salaryForm.value;
      const employee = this.employees.find(e => e.id == formValue.employee_id);
      
      const salaryRecord: SalaryRecord = {
        id: this.editMode ? this.currentEditId! : Date.now(),
        employee_id: formValue.employee_id,
        employee_name: employee?.name || '',
        base_salary: formValue.base_salary,
        bonus: formValue.bonus,
        deductions: formValue.deductions,
        net_salary: formValue.base_salary + formValue.bonus - formValue.deductions,
        pay_period: formValue.pay_period,
        status: formValue.status,
        created_at: new Date().toISOString().split('T')[0]
      };

      if (this.editMode) {
        const index = this.salaryRecords.findIndex(r => r.id === this.currentEditId);
        if (index > -1) {
          this.salaryRecords[index] = salaryRecord;
        }
      } else {
        this.salaryRecords.push(salaryRecord);
      }

      this.calculatePayrollSummary();
      this.closeModal();
    }
  }

  deleteRecord(id: number) {
    if (confirm('Are you sure you want to delete this salary record?')) {
      this.salaryRecords = this.salaryRecords.filter(r => r.id !== id);
      this.calculatePayrollSummary();
    }
  }

  closeModal() {
    this.showNewSalaryForm = false;
    this.editMode = false;
    this.currentEditId = null;
    this.salaryForm.reset();
  }

  // Utility methods
  formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-US', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  }

  formatPayPeriod(period: string): string {
    const date = new Date(period + '-01');
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long' });
  }

  getStatusDisplay(status: string): string {
    return status.charAt(0).toUpperCase() + status.slice(1);
  }

  getEmployeeInitials(name: string): string {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  }

  calculateNetSalary(): number {
    const baseSalary = this.salaryForm.get('base_salary')?.value || 0;
    const bonus = this.salaryForm.get('bonus')?.value || 0;
    const deductions = this.salaryForm.get('deductions')?.value || 0;
    return baseSalary + bonus - deductions;
  }

  viewRecord(record: SalaryRecord) {
    alert(`Viewing details for ${record.employee_name}:\\n\\nBase Salary: $${this.formatCurrency(record.base_salary)}\\nBonus: $${this.formatCurrency(record.bonus)}\\nDeductions: $${this.formatCurrency(record.deductions)}\\nNet Salary: $${this.formatCurrency(record.net_salary)}\\nPay Period: ${this.formatPayPeriod(record.pay_period)}\\nStatus: ${this.getStatusDisplay(record.status)}`);
  }

  exportData() {
    const data = this.getFilteredRecords();
    const csv = [
      ['Employee', 'Base Salary', 'Bonus', 'Deductions', 'Net Salary', 'Pay Period', 'Status'],
      ...data.map(r => [
        r.employee_name,
        r.base_salary.toString(),
        r.bonus.toString(),
        r.deductions.toString(),
        r.net_salary.toString(),
        r.pay_period,
        r.status
      ])
    ].map(row => row.join(',')).join('\\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'salary-report.csv';
    a.click();
    window.URL.revokeObjectURL(url);
  }

  refreshData() {
    this.loadSalaryRecords();
    this.calculatePayrollSummary();
  }

  trackByRecordId(index: number, record: SalaryRecord): number {
    return record.id;
  }
}
