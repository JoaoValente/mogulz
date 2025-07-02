import { Component, OnInit, AfterViewInit, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Employee {
  id: number;
  pid?: number;
  name: string;
  title: string;
  department: string;
  email: string;
  phone: string;
  img?: string;
  tags?: string[];
}

@Component({
  selector: 'app-organigram-simple',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="organigram-container">
      <div class="header-section">
        <div class="header-content">
          <div class="icon-wrapper">
            <div class="organigram-icon">🔗</div>
          </div>
          <div class="header-text">
            <h1>Organizational Chart</h1>
            <p>Interactive organizational structure and hierarchy</p>
          </div>
        </div>
        <div class="header-actions">
          <button class="action-btn primary" (click)="expandAll()">
            <span class="btn-icon">📖</span>
            Expand All
          </button>
          <button class="action-btn secondary" (click)="collapseAll()">
            <span class="btn-icon">📕</span>
            Collapse All
          </button>
          <button class="action-btn secondary" (click)="exportToPDF()">
            <span class="btn-icon">📄</span>
            Export PDF
          </button>
        </div>
      </div>

      <div class="stats-section">
        <div class="stat-card">
          <div class="stat-icon">👨‍💼</div>
          <div class="stat-content">
            <h3>{{stats.totalEmployees}}</h3>
            <p>Total Employees</p>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon">🏢</div>
          <div class="stat-content">
            <h3>{{stats.departments}}</h3>
            <p>Departments</p>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon">📊</div>
          <div class="stat-content">
            <h3>{{stats.levels}}</h3>
            <p>Hierarchy Levels</p>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon">👑</div>
          <div class="stat-content">
            <h3>{{stats.managers}}</h3>
            <p>Managers</p>
          </div>
        </div>
      </div>

      <div class="chart-section">
        <div class="chart-header">
          <h2>Company Hierarchy</h2>
        </div>
        <div #orgChart class="org-chart" id="orgChart">
          <div class="loading-message" *ngIf="isLoading">
            <div class="loading-spinner"></div>
            <p>Loading organizational chart...</p>
          </div>
          <div class="chart-ready" [style.display]="isLoading ? 'none' : 'block'">
            <!-- Chart will be rendered here -->
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .organigram-container {
      padding: 20px;
      background: #f8fafc;
      min-height: 100vh;
    }

    .header-section {
      background: white;
      border-radius: 12px;
      padding: 30px;
      margin-bottom: 30px;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 20px;
    }

    .header-content {
      display: flex;
      align-items: center;
      gap: 20px;
    }

    .icon-wrapper {
      background: linear-gradient(135deg, #38b2ac 0%, #319795 100%);
      padding: 20px;
      border-radius: 12px;
      box-shadow: 0 4px 15px rgba(56, 178, 172, 0.3);
    }

    .organigram-icon {
      font-size: 2.5rem;
      color: white;
    }

    .header-text h1 {
      color: #1a202c;
      font-size: 2.5rem;
      margin: 0;
      font-weight: 700;
    }

    .header-text p {
      color: #718096;
      font-size: 1.1rem;
      margin: 5px 0 0 0;
    }

    .header-actions {
      display: flex;
      gap: 12px;
      flex-wrap: wrap;
    }

    .action-btn {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 12px 20px;
      border: none;
      border-radius: 8px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
      font-size: 0.9rem;
    }

    .action-btn.primary {
      background: linear-gradient(135deg, #38b2ac 0%, #319795 100%);
      color: white;
    }

    .action-btn.primary:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 25px rgba(56, 178, 172, 0.3);
    }

    .action-btn.secondary {
      background: #f7fafc;
      color: #2d3748;
      border: 1px solid #e2e8f0;
    }

    .action-btn.secondary:hover {
      background: #edf2f7;
      transform: translateY(-1px);
    }

    .btn-icon {
      font-size: 1.1rem;
    }

    .stats-section {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 20px;
      margin-bottom: 30px;
    }

    .stat-card {
      background: white;
      border-radius: 12px;
      padding: 25px;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
      border: 1px solid #e2e8f0;
      display: flex;
      align-items: center;
      gap: 20px;
      transition: all 0.3s ease;
    }

    .stat-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
    }

    .stat-icon {
      font-size: 2.5rem;
      width: 70px;
      height: 70px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 12px;
      background: linear-gradient(135deg, #38b2ac 0%, #319795 100%);
      color: white;
    }

    .stat-content h3 {
      font-size: 2rem;
      font-weight: 700;
      color: #1a202c;
      margin: 0 0 5px 0;
    }

    .stat-content p {
      color: #718096;
      margin: 0;
      font-weight: 500;
    }

    .chart-section {
      background: white;
      border-radius: 12px;
      padding: 30px;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
      border: 1px solid #e2e8f0;
    }

    .chart-header {
      display: flex;
      justify-content: center;
      align-items: center;
      margin-bottom: 30px;
      padding-bottom: 20px;
      border-bottom: 1px solid #e2e8f0;
    }

    .chart-header h2 {
      color: #1a202c;
      font-size: 1.8rem;
      margin: 0;
      font-weight: 600;
    }

    .org-chart {
      width: 100%;
      height: 600px;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      background: #fafafa;
      position: relative;
      overflow: hidden;
    }

    .loading-message {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      height: 100%;
      color: #718096;
    }

    .loading-spinner {
      width: 40px;
      height: 40px;
      border: 4px solid #e2e8f0;
      border-top: 4px solid #38b2ac;
      border-radius: 50%;
      animation: spin 1s linear infinite;
      margin-bottom: 20px;
    }

    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }

    .chart-ready {
      width: 100%;
      height: 100%;
    }
  `]
})
export class OrganigramSimpleComponent implements OnInit, AfterViewInit {
  @ViewChild('orgChart', { static: true }) orgChartElement!: ElementRef;
  
  private chart: any;
  isLoading = true;
  
  stats = {
    totalEmployees: 17,
    departments: 4,
    levels: 4,
    managers: 6
  };

  employees: Employee[] = [
    { id: 1, name: "John Smith", title: "CEO", department: "Executive", email: "john.smith@mogulz.com", phone: "+1 (555) 0101" },
    { id: 2, pid: 1, name: "Sarah Johnson", title: "CTO", department: "Technology", email: "sarah.johnson@mogulz.com", phone: "+1 (555) 0102" },
    { id: 3, pid: 1, name: "Mike Wilson", title: "CFO", department: "Finance", email: "mike.wilson@mogulz.com", phone: "+1 (555) 0103" },
    { id: 4, pid: 1, name: "Lisa Anderson", title: "CHRO", department: "Human Resources", email: "lisa.anderson@mogulz.com", phone: "+1 (555) 0104" },
    { id: 5, pid: 2, name: "David Brown", title: "Engineering Manager", department: "Technology", email: "david.brown@mogulz.com", phone: "+1 (555) 0105" },
    { id: 6, pid: 2, name: "Emily Davis", title: "Product Manager", department: "Technology", email: "emily.davis@mogulz.com", phone: "+1 (555) 0106" },
    { id: 7, pid: 3, name: "Robert Miller", title: "Accounting Manager", department: "Finance", email: "robert.miller@mogulz.com", phone: "+1 (555) 0107" },
    { id: 8, pid: 4, name: "Jennifer Garcia", title: "Recruitment Manager", department: "Human Resources", email: "jennifer.garcia@mogulz.com", phone: "+1 (555) 0108" },
    { id: 9, pid: 5, name: "Chris Martinez", title: "Senior Developer", department: "Technology", email: "chris.martinez@mogulz.com", phone: "+1 (555) 0109" },
    { id: 10, pid: 5, name: "Amanda Rodriguez", title: "Frontend Developer", department: "Technology", email: "amanda.rodriguez@mogulz.com", phone: "+1 (555) 0110" },
    { id: 11, pid: 5, name: "Kevin Lee", title: "Backend Developer", department: "Technology", email: "kevin.lee@mogulz.com", phone: "+1 (555) 0111" },
    { id: 12, pid: 6, name: "Nicole Taylor", title: "UX Designer", department: "Technology", email: "nicole.taylor@mogulz.com", phone: "+1 (555) 0112" },
    { id: 13, pid: 7, name: "Mark Thompson", title: "Financial Analyst", department: "Finance", email: "mark.thompson@mogulz.com", phone: "+1 (555) 0113" },
    { id: 14, pid: 8, name: "Jessica White", title: "HR Specialist", department: "Human Resources", email: "jessica.white@mogulz.com", phone: "+1 (555) 0114" },
    { id: 15, pid: 1, name: "Alex Chen", title: "CMO", department: "Marketing", email: "alex.chen@mogulz.com", phone: "+1 (555) 0115" },
    { id: 16, pid: 15, name: "Maria Gonzalez", title: "Marketing Manager", department: "Marketing", email: "maria.gonzalez@mogulz.com", phone: "+1 (555) 0116" },
    { id: 17, pid: 16, name: "Tom Wilson", title: "Digital Marketing Specialist", department: "Marketing", email: "tom.wilson@mogulz.com", phone: "+1 (555) 0117" }
  ];

  ngOnInit() {
    console.log('OrganigramSimpleComponent initialized');
  }

  ngAfterViewInit() {
    console.log('AfterViewInit called, starting initialization...');
    setTimeout(() => {
      this.initializeChart();
    }, 500);
  }

  private async initializeChart() {
    console.log('Starting chart initialization...');
    
    try {
      // Load CSS first
      await this.loadOrgChartCSS();
      
      // Then load JS
      await this.loadOrgChartJS();
      
      // Create chart
      this.createChart();
      
    } catch (error) {
      console.error('Failed to initialize chart:', error);
      this.createFallbackMessage();
    }
  }

  private loadOrgChartCSS(): Promise<void> {
    return new Promise((resolve) => {
      if (document.querySelector('link[href*="orgchart"]')) {
        resolve();
        return;
      }

      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = 'https://unpkg.com/@balkangraph/orgchart.js/dist/orgchart.css';
      link.onload = () => {
        console.log('OrgChart CSS loaded');
        resolve();
      };
      link.onerror = () => {
        console.warn('Failed to load CSS, continuing...');
        resolve();
      };
      document.head.appendChild(link);
    });
  }

  private loadOrgChartJS(): Promise<void> {
    return new Promise((resolve, reject) => {
      if ((window as any).OrgChart) {
        resolve();
        return;
      }

      const script = document.createElement('script');
      script.src = 'https://unpkg.com/@balkangraph/orgchart.js/dist/orgchart.js';
      script.onload = () => {
        console.log('OrgChart JS loaded');
        resolve();
      };
      script.onerror = () => {
        console.error('Failed to load OrgChart JS');
        reject(new Error('Failed to load OrgChart'));
      };
      document.head.appendChild(script);
    });
  }

  private createChart() {
    console.log('Creating chart...');
    this.isLoading = false;

    const OrgChartClass = (window as any).OrgChart;
    if (!OrgChartClass) {
      console.error('OrgChart not available');
      this.createFallbackMessage();
      return;
    }

    const chartContainer = this.orgChartElement.nativeElement.querySelector('.chart-ready');
    if (!chartContainer) {
      console.error('Chart container not found');
      return;
    }

    const nodes = this.employees.map(emp => ({
      id: emp.id,
      pid: emp.pid,
      name: emp.name,
      title: emp.title,
      department: emp.department,
      email: emp.email,
      phone: emp.phone,
      img: `https://ui-avatars.com/api/?name=${encodeURIComponent(emp.name)}&background=38b2ac&color=ffffff&size=128`
    }));

    try {
      this.chart = new OrgChartClass(chartContainer, {
        mouseScroll: OrgChartClass.action ? OrgChartClass.action.none : 0,
        enableSearch: false,
        enableDragDrop: false,
        zoom: {
          speed: 0,
          smooth: 0
        },
        scaleInitial: OrgChartClass.match ? OrgChartClass.match.boundary : 1,
        template: "olivia",
        nodeBinding: {
          field_0: "name",
          field_1: "title",
          field_2: "department",
          img_0: "img"
        },
        nodes: nodes
      });

      console.log('Chart created successfully with', nodes.length, 'nodes');
      
      // Add zoom prevention
      this.preventZoom();
      
    } catch (error) {
      console.error('Error creating chart:', error);
      this.createFallbackMessage();
    }
  }

  private preventZoom() {
    const chartContainer = this.orgChartElement.nativeElement.querySelector('.chart-ready');
    if (!chartContainer) return;

    // Prevent wheel zoom
    chartContainer.addEventListener('wheel', (e: WheelEvent) => {
      e.preventDefault();
      e.stopPropagation();
      return false;
    }, { passive: false });

    // Prevent keyboard zoom
    chartContainer.addEventListener('keydown', (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && (e.key === '+' || e.key === '-' || e.key === '0')) {
        e.preventDefault();
        e.stopPropagation();
        return false;
      }
      return true;
    }, { passive: false });

    console.log('Zoom prevention applied');
  }

  private createFallbackMessage() {
    this.isLoading = false;
    const chartContainer = this.orgChartElement.nativeElement.querySelector('.chart-ready');
    if (chartContainer) {
      chartContainer.innerHTML = `
        <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100%; color: #718096;">
          <h3 style="margin-bottom: 20px;">Organizational Chart</h3>
          <p>Unable to load the chart library. Please check your internet connection and refresh the page.</p>
          <div style="margin-top: 30px; text-align: left;">
            <h4>Company Structure:</h4>
            <ul style="list-style: none; padding: 0;">
              <li style="margin: 10px 0; padding: 10px; background: #f7fafc; border-radius: 6px;">
                <strong>John Smith</strong> - CEO
              </li>
              <li style="margin: 10px 0; padding: 10px; background: #edf2f7; border-radius: 6px; margin-left: 20px;">
                <strong>Sarah Johnson</strong> - CTO
              </li>
              <li style="margin: 10px 0; padding: 10px; background: #edf2f7; border-radius: 6px; margin-left: 20px;">
                <strong>Mike Wilson</strong> - CFO
              </li>
              <li style="margin: 10px 0; padding: 10px; background: #edf2f7; border-radius: 6px; margin-left: 20px;">
                <strong>Lisa Anderson</strong> - CHRO
              </li>
            </ul>
          </div>
        </div>
      `;
    }
  }

  expandAll() {
    if (this.chart && this.chart.expand) {
      this.chart.expand('all');
    }
  }

  collapseAll() {
    if (this.chart && this.chart.collapse) {
      this.chart.collapse('all');
    }
  }

  exportToPDF() {
    if (this.chart && this.chart.exportPDF) {
      this.chart.exportPDF({
        filename: "mogulz-organigram.pdf",
        margin: [50, 60, 50, 60],
        format: 'A4'
      });
    } else {
      alert('PDF Export: Please use your browser\'s Print > Save as PDF functionality.');
      window.print();
    }
  }
}
