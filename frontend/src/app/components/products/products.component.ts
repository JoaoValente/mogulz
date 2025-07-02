import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="products-container">
      <div class="header-section">
        <div class="header-content">
          <div class="icon-wrapper">
            <div class="products-icon">📦</div>
          </div>
          <h1>Product Management</h1>
          <p>Comprehensive product catalog and inventory management system</p>
          <div class="quick-actions">
            <button class="quick-btn">➕ Add Product</button>
            <button class="quick-btn">📊 View Reports</button>
            <button class="quick-btn">🏪 Manage Categories</button>
          </div>
        </div>
      </div>

      <div class="metrics-section">
        <div class="metric-card">
          <div class="metric-icon">📦</div>
          <div class="metric-content">
            <h3>1,247</h3>
            <p>Total Products</p>
            <span class="metric-change positive">+12%</span>
          </div>
        </div>
        <div class="metric-card">
          <div class="metric-icon">📈</div>
          <div class="metric-content">
            <h3>$2.4M</h3>
            <p>Inventory Value</p>
            <span class="metric-change positive">+8%</span>
          </div>
        </div>
        <div class="metric-card">
          <div class="metric-icon">⚠️</div>
          <div class="metric-content">
            <h3>23</h3>
            <p>Low Stock Items</p>
            <span class="metric-change negative">-5%</span>
          </div>
        </div>
        <div class="metric-card">
          <div class="metric-icon">🏪</div>
          <div class="metric-content">
            <h3>45</h3>
            <p>Categories</p>
            <span class="metric-change neutral">0%</span>
          </div>
        </div>
      </div>
      
      <div class="feature-grid">
        <div class="feature-card products-card">
          <div class="card-header">
            <div class="card-icon">📦</div>
            <h3>Product Catalog</h3>
            <span class="status-badge active">Active</span>
          </div>
          <p>Manage your complete product portfolio with detailed specifications, pricing, and media assets</p>
          <div class="feature-highlights">
            <div class="highlight-item">
              <span class="highlight-icon">✨</span>
              <span>Rich product profiles</span>
            </div>
            <div class="highlight-item">
              <span class="highlight-icon">💰</span>
              <span>Dynamic pricing engine</span>
            </div>
            <div class="highlight-item">
              <span class="highlight-icon">📸</span>
              <span>Media management</span>
            </div>
            <div class="highlight-item">
              <span class="highlight-icon">🔍</span>
              <span>Advanced search & filters</span>
            </div>
          </div>
          <button class="feature-btn primary">Manage Products</button>
        </div>

        <div class="feature-card inventory-card">
          <div class="card-header">
            <div class="card-icon">📊</div>
            <h3>Inventory Tracking</h3>
            <span class="status-badge warning">Alerts</span>
          </div>
          <p>Real-time inventory management with automated stock alerts and predictive analytics</p>
          <div class="feature-highlights">
            <div class="highlight-item">
              <span class="highlight-icon">📈</span>
              <span>Real-time stock levels</span>
            </div>
            <div class="highlight-item">
              <span class="highlight-icon">🔔</span>
              <span>Automated alerts</span>
            </div>
            <div class="highlight-item">
              <span class="highlight-icon">📊</span>
              <span>Demand forecasting</span>
            </div>
            <div class="highlight-item">
              <span class="highlight-icon">🚚</span>
              <span>Supplier integration</span>
            </div>
          </div>
          <button class="feature-btn">Track Inventory</button>
        </div>

        <div class="feature-card categories-card">
          <div class="card-header">
            <div class="card-icon">🏪</div>
            <h3>Category Management</h3>
            <span class="status-badge success">Organized</span>
          </div>
          <p>Hierarchical category structure with smart tagging and automated product classification</p>
          <div class="feature-highlights">
            <div class="highlight-item">
              <span class="highlight-icon">🗂️</span>
              <span>Nested categories</span>
            </div>
            <div class="highlight-item">
              <span class="highlight-icon">🏷️</span>
              <span>Smart tagging system</span>
            </div>
            <div class="highlight-item">
              <span class="highlight-icon">🤖</span>
              <span>Auto-classification</span>
            </div>
            <div class="highlight-item">
              <span class="highlight-icon">📋</span>
              <span>Custom attributes</span>
            </div>
          </div>
          <button class="feature-btn">Organize Categories</button>
        </div>

        <div class="feature-card analytics-card">
          <div class="card-header">
            <div class="card-icon">📈</div>
            <h3>Product Analytics</h3>
            <span class="status-badge info">Insights</span>
          </div>
          <p>Comprehensive analytics dashboard with performance metrics and business intelligence</p>
          <div class="feature-highlights">
            <div class="highlight-item">
              <span class="highlight-icon">📊</span>
              <span>Sales performance</span>
            </div>
            <div class="highlight-item">
              <span class="highlight-icon">🎯</span>
              <span>Trend analysis</span>
            </div>
            <div class="highlight-item">
              <span class="highlight-icon">💡</span>
              <span>Smart recommendations</span>
            </div>
            <div class="highlight-item">
              <span class="highlight-icon">📋</span>
              <span>Custom reports</span>
            </div>
          </div>
          <button class="feature-btn">View Analytics</button>
        </div>
      </div>

      <div class="recent-section">
        <h3>Recent Activity</h3>
        <div class="activity-timeline">
          <div class="timeline-item">
            <div class="timeline-marker new"></div>
            <div class="timeline-content">
              <h4>New Product Added</h4>
              <p><strong>iPhone 15 Pro Max</strong> added to Electronics category</p>
              <span class="timeline-time">2 minutes ago</span>
            </div>
          </div>
          <div class="timeline-item">
            <div class="timeline-marker update"></div>
            <div class="timeline-content">
              <h4>Stock Alert</h4>
              <p><strong>MacBook Air M2</strong> stock below threshold (5 units remaining)</p>
              <span class="timeline-time">15 minutes ago</span>
            </div>
          </div>
          <div class="timeline-item">
            <div class="timeline-marker success"></div>
            <div class="timeline-content">
              <h4>Category Updated</h4>
              <p><strong>Gaming Accessories</strong> category restructured</p>
              <span class="timeline-time">1 hour ago</span>
            </div>
          </div>
          <div class="timeline-item">
            <div class="timeline-marker info"></div>
            <div class="timeline-content">
              <h4>Price Update</h4>
              <p><strong>Samsung Galaxy S24</strong> price adjusted to $899</p>
              <span class="timeline-time">3 hours ago</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .products-container {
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
      max-width: 900px;
      margin: 0 auto;
    }

    .icon-wrapper {
      margin-bottom: 20px;
    }

    .products-icon {
      font-size: 3.5rem;
      animation: float 3s ease-in-out infinite;
    }

    @keyframes float {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-10px); }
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
      margin-bottom: 30px;
    }

    .quick-actions {
      display: flex;
      justify-content: center;
      gap: 15px;
      flex-wrap: wrap;
    }

    .quick-btn {
      background: linear-gradient(135deg, #667eea, #764ba2);
      color: white;
      border: none;
      padding: 10px 20px;
      border-radius: 20px;
      cursor: pointer;
      font-weight: 600;
      transition: all 0.3s ease;
      font-size: 0.9rem;
    }

    .quick-btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 20px rgba(102,126,234,0.3);
    }

    .metrics-section {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 20px;
      max-width: 1000px;
      margin: -30px auto 40px;
      padding: 0 20px;
      position: relative;
      z-index: 2;
    }

    .metric-card {
      background: rgba(255,255,255,0.95);
      backdrop-filter: blur(20px);
      border-radius: 20px;
      padding: 25px;
      text-align: center;
      border: 1px solid rgba(255,255,255,0.2);
      transition: all 0.3s ease;
    }

    .metric-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 15px 30px rgba(0,0,0,0.15);
    }

    .metric-icon {
      font-size: 2.5rem;
      margin-bottom: 15px;
    }

    .metric-content h3 {
      font-size: 2rem;
      font-weight: 700;
      color: #333;
      margin: 0 0 5px 0;
    }

    .metric-content p {
      color: #666;
      margin: 0 0 10px 0;
      font-weight: 500;
    }

    .metric-change {
      font-size: 0.8rem;
      font-weight: 600;
      padding: 2px 8px;
      border-radius: 10px;
    }

    .metric-change.positive {
      background: #d4edda;
      color: #155724;
    }

    .metric-change.negative {
      background: #f8d7da;
      color: #721c24;
    }

    .metric-change.neutral {
      background: #e2e3e5;
      color: #383d41;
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

    .products-card::before { background: linear-gradient(90deg, #667eea, #764ba2); }
    .inventory-card::before { background: linear-gradient(90deg, #f093fb, #f5576c); }
    .categories-card::before { background: linear-gradient(90deg, #4facfe, #00f2fe); }
    .analytics-card::before { background: linear-gradient(90deg, #43e97b, #38f9d7); }

    .card-header {
      display: flex;
      align-items: center;
      gap: 15px;
      margin-bottom: 20px;
      position: relative;
    }

    .card-icon {
      font-size: 2rem;
      width: 50px;
      height: 50px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, #667eea, #764ba2);
      border-radius: 12px;
      color: white;
    }

    .card-header h3 {
      font-size: 1.4rem;
      font-weight: 700;
      color: #333;
      margin: 0;
      flex: 1;
    }

    .status-badge {
      padding: 4px 12px;
      border-radius: 12px;
      font-size: 0.7rem;
      font-weight: 600;
      text-transform: uppercase;
    }

    .status-badge.active {
      background: #d4edda;
      color: #155724;
    }

    .status-badge.warning {
      background: #fff3cd;
      color: #856404;
    }

    .status-badge.success {
      background: #d1ecf1;
      color: #0c5460;
    }

    .status-badge.info {
      background: #e7f3ff;
      color: #0066cc;
    }

    .feature-card p {
      color: #666;
      line-height: 1.6;
      margin-bottom: 25px;
    }

    .feature-highlights {
      margin-bottom: 25px;
    }

    .highlight-item {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-bottom: 12px;
      color: #555;
      font-size: 0.9rem;
    }

    .highlight-icon {
      width: 20px;
      text-align: center;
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

    .feature-btn.primary {
      background: linear-gradient(135deg, #ff6b6b, #ee5a6f);
    }

    .feature-btn.primary:hover {
      box-shadow: 0 8px 25px rgba(255,107,107,0.3);
    }

    .recent-section {
      max-width: 800px;
      margin: 0 auto;
      padding: 40px 20px;
    }

    .recent-section h3 {
      color: white;
      text-align: center;
      margin-bottom: 30px;
      font-size: 1.8rem;
      font-weight: 700;
    }

    .activity-timeline {
      background: rgba(255,255,255,0.95);
      border-radius: 20px;
      padding: 30px;
      backdrop-filter: blur(20px);
      position: relative;
    }

    .activity-timeline::before {
      content: '';
      position: absolute;
      left: 45px;
      top: 30px;
      bottom: 30px;
      width: 2px;
      background: linear-gradient(to bottom, #667eea, #764ba2);
    }

    .timeline-item {
      display: flex;
      gap: 20px;
      margin-bottom: 25px;
      position: relative;
    }

    .timeline-item:last-child {
      margin-bottom: 0;
    }

    .timeline-marker {
      width: 12px;
      height: 12px;
      border-radius: 50%;
      border: 3px solid white;
      box-shadow: 0 0 0 2px;
      position: relative;
      z-index: 2;
      margin-top: 8px;
    }

    .timeline-marker.new { box-shadow: 0 0 0 2px #ff6b6b; background: #ff6b6b; }
    .timeline-marker.update { box-shadow: 0 0 0 2px #ffa726; background: #ffa726; }
    .timeline-marker.success { box-shadow: 0 0 0 2px #66bb6a; background: #66bb6a; }
    .timeline-marker.info { box-shadow: 0 0 0 2px #42a5f5; background: #42a5f5; }

    .timeline-content {
      flex: 1;
    }

    .timeline-content h4 {
      margin: 0 0 8px 0;
      color: #333;
      font-weight: 600;
    }

    .timeline-content p {
      margin: 0 0 5px 0;
      color: #666;
      line-height: 1.4;
    }

    .timeline-time {
      font-size: 0.8rem;
      color: #999;
    }

    @media (max-width: 768px) {
      .header-section h1 {
        font-size: 2.5rem;
      }
      
      .metrics-section {
        grid-template-columns: repeat(2, 1fr);
        gap: 15px;
      }
      
      .feature-grid {
        grid-template-columns: 1fr;
        gap: 20px;
      }
      
      .quick-actions {
        flex-direction: column;
        align-items: center;
      }
      
      .activity-timeline::before {
        left: 25px;
      }
    }
  `]
})
export class ProductsComponent {}
