import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ProductService } from '../../services/product.service';

export interface Store {
  id: number;
  name: string;
  location: string;
  manager: string;
  products_count: number;
  created_at: string;
}

export interface InventoryItem {
  id: number;
  product_id: number;
  product_name: string;
  store_id: number;
  store_name: string;
  quantity: number;
  last_updated: string;
}

@Component({
  selector: 'app-warehouse',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule
  ],
  template: `
    <div class="warehouse-container">
      <div class="header-section">
        <div class="header-content">
          <div class="icon-wrapper">
            <div class="warehouse-icon">🏪</div>
          </div>
          <h1>Warehouse Management</h1>
          <p>Comprehensive store and inventory management across all locations</p>
        </div>
      </div>

      <div class="overview-cards">
        <div class="overview-card">
          <div class="card-icon">🏪</div>
          <div class="card-content">
            <h3>{{stores.length}}</h3>
            <p>Active Stores</p>
            <span class="card-trend positive">+2 this month</span>
          </div>
        </div>
        <div class="overview-card">
          <div class="card-icon">📦</div>
          <div class="card-content">
            <h3>{{getTotalProducts()}}</h3>
            <p>Total Products</p>
            <span class="card-trend positive">+15%</span>
          </div>
        </div>
        <div class="overview-card">
          <div class="card-icon">⚠️</div>
          <div class="card-content">
            <h3>{{getLowStockCount()}}</h3>
            <p>Low Stock Alerts</p>
            <span class="card-trend negative">Action needed</span>
          </div>
        </div>
        <div class="overview-card">
          <div class="card-icon">📊</div>
          <div class="card-content">
            <h3>{{getAverageStock()}}</h3>
            <p>Avg. Stock Level</p>
            <span class="card-trend neutral">Stable</span>
          </div>
        </div>
      </div>

      <div class="main-content">
        <div class="navigation-tabs">
          <button 
            class="nav-tab" 
            [class.active]="activeTab === 'stores'" 
            (click)="activeTab = 'stores'"
          >
            <span class="tab-icon">🏪</span>
            <span class="tab-label">Store Management</span>
          </button>
          <button 
            class="nav-tab" 
            [class.active]="activeTab === 'inventory'" 
            (click)="activeTab = 'inventory'"
          >
            <span class="tab-icon">📦</span>
            <span class="tab-label">Inventory Control</span>
          </button>
        </div>

        <!-- Stores Tab -->
        <div class="tab-panel" *ngIf="activeTab === 'stores'">
          <div class="panel-header">
            <h2>Store Locations</h2>
            <div class="header-actions">
              <button class="action-btn primary" (click)="openAddStoreDialog()">
                <span class="btn-icon">➕</span>
                Add New Store
              </button>
              <button class="action-btn">
                <span class="btn-icon">📊</span>
                Store Analytics
              </button>
            </div>
          </div>

          <div class="stores-grid">
            <div class="store-card" *ngFor="let store of stores">
              <div class="store-header">
                <div class="store-icon">🏪</div>
                <div class="store-info">
                  <h3>{{store.name}}</h3>
                  <p class="store-location">📍 {{store.location}}</p>
                </div>
                <div class="store-menu">
                  <button class="menu-btn" (click)="editStore(store)">⚙️</button>
                </div>
              </div>
              <div class="store-details">
                <div class="detail-item">
                  <span class="detail-label">Manager:</span>
                  <span class="detail-value">{{store.manager}}</span>
                </div>
                <div class="detail-item">
                  <span class="detail-label">Products:</span>
                  <span class="detail-value">{{store.products_count}} items</span>
                </div>
                <div class="detail-item">
                  <span class="detail-label">Since:</span>
                  <span class="detail-value">{{store.created_at | date:'MMM yyyy'}}</span>
                </div>
              </div>
              <div class="store-actions">
                <button class="store-btn primary" (click)="viewStoreDetails(store)">
                  View Details
                </button>
                <button class="store-btn danger" (click)="deleteStore(store.id)">
                  Remove
                </button>
              </div>
            </div>

            <div class="add-store-card" (click)="openAddStoreDialog()">
              <div class="add-icon">➕</div>
              <h3>Add New Store</h3>
              <p>Expand your warehouse network</p>
            </div>
          </div>
        </div>

        <!-- Inventory Tab -->
        <div class="tab-panel" *ngIf="activeTab === 'inventory'">
          <div class="panel-header">
            <h2>Inventory Management</h2>
            <div class="header-actions">
              <select class="filter-dropdown" [(ngModel)]="selectedStoreFilter" (change)="filterInventory()">
                <option value="">All Stores</option>
                <option *ngFor="let store of stores" [value]="store.id">{{store.name}}</option>
              </select>
              <button class="action-btn primary" (click)="openUpdateInventoryDialog()">
                <span class="btn-icon">🔄</span>
                Update Inventory
              </button>
            </div>
          </div>

          <div class="inventory-table-container">
            <div class="table-wrapper">
              <table class="modern-table">
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Store Location</th>
                    <th>Stock Level</th>
                    <th>Status</th>
                    <th>Last Updated</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  <tr *ngFor="let item of filteredInventory" [class.low-stock-row]="item.quantity < 10">
                    <td>
                      <div class="product-cell">
                        <div class="product-icon">📦</div>
                        <span class="product-name">{{item.product_name}}</span>
                      </div>
                    </td>
                    <td>
                      <div class="store-cell">
                        <span class="store-name">{{item.store_name}}</span>
                      </div>
                    </td>
                    <td>
                      <div class="quantity-cell">
                        <span class="quantity-number" [class.low]="item.quantity < 10">{{item.quantity}}</span>
                        <span class="quantity-unit">units</span>
                      </div>
                    </td>
                    <td>
                      <span class="status-badge" [class]="getStockStatusClass(item.quantity)">
                        {{getStockStatus(item.quantity)}}
                      </span>
                    </td>
                    <td>
                      <span class="date-text">{{item.last_updated | date:'MMM d, yyyy'}}</span>
                    </td>
                    <td>
                      <div class="action-buttons">
                        <button class="table-btn update" (click)="updateQuantity(item)">
                          🔄 Update
                        </button>
                        <button class="table-btn details" (click)="viewItemDetails(item)">
                          👁️ Details
                        </button>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div class="empty-state" *ngIf="filteredInventory.length === 0">
            <div class="empty-icon">📦</div>
            <h3>No inventory items found</h3>
            <p>Try adjusting your filters or add new inventory items</p>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .warehouse-container {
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

    .warehouse-icon {
      font-size: 3.5rem;
      animation: rotate 4s linear infinite;
    }

    @keyframes rotate {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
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

    .overview-cards {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 20px;
      max-width: 1000px;
      margin: -30px auto 40px;
      padding: 0 20px;
      position: relative;
      z-index: 2;
    }

    .overview-card {
      background: rgba(255,255,255,0.95);
      backdrop-filter: blur(20px);
      border-radius: 20px;
      padding: 25px;
      text-align: center;
      border: 1px solid rgba(255,255,255,0.2);
      transition: all 0.3s ease;
    }

    .overview-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 15px 30px rgba(0,0,0,0.15);
    }

    .card-icon {
      font-size: 2.5rem;
      margin-bottom: 15px;
    }

    .card-content h3 {
      font-size: 2rem;
      font-weight: 700;
      color: #333;
      margin: 0 0 5px 0;
    }

    .card-content p {
      color: #666;
      margin: 0 0 10px 0;
      font-weight: 500;
    }

    .card-trend {
      font-size: 0.8rem;
      font-weight: 600;
      padding: 2px 8px;
      border-radius: 10px;
    }

    .card-trend.positive {
      background: #d4edda;
      color: #155724;
    }

    .card-trend.negative {
      background: #f8d7da;
      color: #721c24;
    }

    .card-trend.neutral {
      background: #e2e3e5;
      color: #383d41;
    }

    .main-content {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 20px 40px;
    }

    .navigation-tabs {
      display: flex;
      gap: 10px;
      margin-bottom: 30px;
      justify-content: center;
    }

    .nav-tab {
      background: rgba(255,255,255,0.2);
      color: white;
      border: 2px solid rgba(255,255,255,0.3);
      padding: 15px 25px;
      border-radius: 25px;
      cursor: pointer;
      transition: all 0.3s ease;
      backdrop-filter: blur(10px);
      display: flex;
      align-items: center;
      gap: 10px;
      font-weight: 600;
    }

    .nav-tab:hover,
    .nav-tab.active {
      background: rgba(255,255,255,0.95);
      color: #667eea;
      transform: translateY(-2px);
      box-shadow: 0 8px 25px rgba(0,0,0,0.15);
    }

    .tab-icon {
      font-size: 1.2rem;
    }

    .tab-panel {
      background: rgba(255,255,255,0.95);
      backdrop-filter: blur(20px);
      border-radius: 20px;
      padding: 30px;
      border: 1px solid rgba(255,255,255,0.2);
    }

    .panel-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 30px;
      flex-wrap: wrap;
      gap: 20px;
    }

    .panel-header h2 {
      font-size: 1.8rem;
      font-weight: 700;
      color: #333;
      margin: 0;
    }

    .header-actions {
      display: flex;
      gap: 15px;
      align-items: center;
      flex-wrap: wrap;
    }

    .action-btn {
      background: linear-gradient(135deg, #667eea, #764ba2);
      color: white;
      border: none;
      padding: 10px 20px;
      border-radius: 20px;
      cursor: pointer;
      font-weight: 600;
      transition: all 0.3s ease;
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .action-btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 20px rgba(102,126,234,0.3);
    }

    .action-btn.primary {
      background: linear-gradient(135deg, #ff6b6b, #ee5a6f);
    }

    .action-btn.primary:hover {
      box-shadow: 0 8px 20px rgba(255,107,107,0.3);
    }

    .filter-dropdown {
      padding: 10px 15px;
      border: 2px solid #e1e5e9;
      border-radius: 15px;
      background: white;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.3s ease;
      min-width: 200px;
    }

    .filter-dropdown:focus {
      outline: none;
      border-color: #667eea;
      box-shadow: 0 0 0 3px rgba(102,126,234,0.1);
    }

    .stores-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
      gap: 25px;
    }

    .store-card {
      background: white;
      border-radius: 15px;
      padding: 25px;
      border: 2px solid #f1f3f4;
      transition: all 0.3s ease;
      position: relative;
      overflow: hidden;
    }

    .store-card::before {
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

    .store-card:hover::before {
      transform: scaleX(1);
    }

    .store-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 15px 30px rgba(0,0,0,0.1);
      border-color: #667eea;
    }

    .store-header {
      display: flex;
      align-items: center;
      gap: 15px;
      margin-bottom: 20px;
    }

    .store-icon {
      font-size: 2rem;
      width: 50px;
      height: 50px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, #667eea, #764ba2);
      border-radius: 12px;
    }

    .store-info {
      flex: 1;
    }

    .store-info h3 {
      font-size: 1.2rem;
      font-weight: 700;
      color: #333;
      margin: 0 0 5px 0;
    }

    .store-location {
      color: #666;
      margin: 0;
      font-size: 0.9rem;
    }

    .menu-btn {
      background: #f8f9fa;
      border: none;
      width: 35px;
      height: 35px;
      border-radius: 8px;
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .menu-btn:hover {
      background: #e9ecef;
      transform: scale(1.1);
    }

    .store-details {
      margin-bottom: 20px;
    }

    .detail-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 10px;
      padding: 8px 0;
      border-bottom: 1px solid #f1f3f4;
    }

    .detail-item:last-child {
      border-bottom: none;
    }

    .detail-label {
      color: #666;
      font-weight: 500;
    }

    .detail-value {
      color: #333;
      font-weight: 600;
    }

    .store-actions {
      display: flex;
      gap: 10px;
    }

    .store-btn {
      flex: 1;
      padding: 10px;
      border: none;
      border-radius: 10px;
      cursor: pointer;
      font-weight: 600;
      transition: all 0.3s ease;
    }

    .store-btn.primary {
      background: linear-gradient(135deg, #667eea, #764ba2);
      color: white;
    }

    .store-btn.danger {
      background: #f8f9fa;
      color: #dc3545;
      border: 1px solid #e9ecef;
    }

    .store-btn:hover {
      transform: translateY(-2px);
    }

    .add-store-card {
      background: linear-gradient(135deg, rgba(102,126,234,0.1), rgba(118,75,162,0.1));
      border: 2px dashed #667eea;
      border-radius: 15px;
      padding: 40px 25px;
      text-align: center;
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .add-store-card:hover {
      background: linear-gradient(135deg, rgba(102,126,234,0.2), rgba(118,75,162,0.2));
      transform: translateY(-5px);
    }

    .add-icon {
      font-size: 3rem;
      color: #667eea;
      margin-bottom: 15px;
    }

    .add-store-card h3 {
      color: #667eea;
      margin: 0 0 10px 0;
    }

    .add-store-card p {
      color: #666;
      margin: 0;
    }

    .inventory-table-container {
      background: white;
      border-radius: 15px;
      overflow: hidden;
      box-shadow: 0 4px 20px rgba(0,0,0,0.08);
    }

    .table-wrapper {
      overflow-x: auto;
    }

    .modern-table {
      width: 100%;
      border-collapse: collapse;
    }

    .modern-table th {
      background: linear-gradient(135deg, #667eea, #764ba2);
      color: white;
      padding: 15px;
      text-align: left;
      font-weight: 600;
      font-size: 0.9rem;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .modern-table td {
      padding: 15px;
      border-bottom: 1px solid #f1f3f4;
    }

    .modern-table tr:hover {
      background: #f8f9fa;
    }

    .modern-table tr.low-stock-row {
      background: rgba(255,107,107,0.1);
    }

    .product-cell {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .product-icon {
      font-size: 1.5rem;
    }

    .product-name {
      font-weight: 600;
      color: #333;
    }

    .store-cell .store-name {
      color: #667eea;
      font-weight: 500;
    }

    .quantity-cell {
      display: flex;
      align-items: center;
      gap: 5px;
    }

    .quantity-number {
      font-size: 1.2rem;
      font-weight: 700;
      color: #333;
    }

    .quantity-number.low {
      color: #dc3545;
    }

    .quantity-unit {
      color: #666;
      font-size: 0.8rem;
    }

    .status-badge {
      padding: 4px 12px;
      border-radius: 12px;
      font-size: 0.8rem;
      font-weight: 600;
      text-transform: uppercase;
    }

    .status-badge.in-stock {
      background: #d4edda;
      color: #155724;
    }

    .status-badge.low-stock {
      background: #fff3cd;
      color: #856404;
    }

    .status-badge.out-of-stock {
      background: #f8d7da;
      color: #721c24;
    }

    .date-text {
      color: #666;
      font-size: 0.9rem;
    }

    .action-buttons {
      display: flex;
      gap: 8px;
    }

    .table-btn {
      padding: 6px 12px;
      border: none;
      border-radius: 8px;
      cursor: pointer;
      font-size: 0.8rem;
      font-weight: 600;
      transition: all 0.3s ease;
    }

    .table-btn.update {
      background: #e3f2fd;
      color: #1976d2;
    }

    .table-btn.details {
      background: #f3e5f5;
      color: #7b1fa2;
    }

    .table-btn:hover {
      transform: translateY(-1px);
    }

    .empty-state {
      text-align: center;
      padding: 60px 20px;
      color: #666;
    }

    .empty-icon {
      font-size: 4rem;
      margin-bottom: 20px;
      opacity: 0.5;
    }

    .empty-state h3 {
      margin-bottom: 10px;
      color: #333;
    }

    @media (max-width: 768px) {
      .header-section h1 {
        font-size: 2.5rem;
      }
      
      .overview-cards {
        grid-template-columns: repeat(2, 1fr);
        gap: 15px;
      }
      
      .stores-grid {
        grid-template-columns: 1fr;
      }
      
      .navigation-tabs {
        flex-direction: column;
        align-items: center;
      }
      
      .panel-header {
        flex-direction: column;
        align-items: stretch;
      }
      
      .header-actions {
        justify-content: center;
      }
    }
  `]
})
export class WarehouseComponent implements OnInit {
  stores: Store[] = [];
  inventory: InventoryItem[] = [];
  filteredInventory: InventoryItem[] = [];
  selectedStoreFilter: number | string = '';
  activeTab: string = 'stores';

  constructor(
    private productService: ProductService,
    private fb: FormBuilder
  ) {}

  ngOnInit() {
    this.loadStores();
    this.loadInventory();
  }

  loadStores() {
    // Mock data - replace with actual API call
    this.stores = [
      {
        id: 1,
        name: 'Main Store - Downtown',
        location: 'New York, NY',
        manager: 'John Smith',
        products_count: 150,
        created_at: '2024-01-15'
      },
      {
        id: 2,
        name: 'Branch Store - Mall',
        location: 'Los Angeles, CA',
        manager: 'Sarah Johnson',
        products_count: 89,
        created_at: '2024-02-20'
      }
    ];
  }

  loadInventory() {
    // Mock data - replace with actual API call
    this.inventory = [
      {
        id: 1,
        product_id: 1,
        product_name: 'Laptop Model X',
        store_id: 1,
        store_name: 'Main Store - Downtown',
        quantity: 25,
        last_updated: '2024-12-01'
      },
      {
        id: 2,
        product_id: 2,
        product_name: 'Wireless Mouse',
        store_id: 1,
        store_name: 'Main Store - Downtown',
        quantity: 5,
        last_updated: '2024-11-28'
      },
      {
        id: 3,
        product_id: 1,
        product_name: 'Laptop Model X',
        store_id: 2,
        store_name: 'Branch Store - Mall',
        quantity: 15,
        last_updated: '2024-11-30'
      }
    ];
    this.filteredInventory = [...this.inventory];
  }

  filterInventory() {
    if (this.selectedStoreFilter === '') {
      this.filteredInventory = [...this.inventory];
    } else {
      this.filteredInventory = this.inventory.filter(
        item => item.store_id === this.selectedStoreFilter
      );
    }
  }

  openAddStoreDialog() {
    // Implement add store dialog
    console.log('Add store dialog');
  }

  editStore(store: Store) {
    // Implement edit store functionality
    console.log('Edit store:', store);
  }

  deleteStore(storeId: number) {
    // Implement delete store functionality
    console.log('Delete store:', storeId);
  }

  openUpdateInventoryDialog() {
    // Implement update inventory dialog
    console.log('Update inventory dialog');
  }

  updateQuantity(item: InventoryItem) {
    // Implement update quantity functionality
    console.log('Update quantity for:', item);
  }

  getTotalProducts(): number {
    return this.stores.reduce((total, store) => total + store.products_count, 0);
  }

  getLowStockCount(): number {
    return this.inventory.filter(item => item.quantity < 10).length;
  }

  getAverageStock(): number {
    if (this.inventory.length === 0) return 0;
    const total = this.inventory.reduce((sum, item) => sum + item.quantity, 0);
    return Math.round(total / this.inventory.length);
  }

  getStockStatus(quantity: number): string {
    if (quantity === 0) return 'Out of Stock';
    if (quantity < 10) return 'Low Stock';
    return 'In Stock';
  }

  getStockStatusClass(quantity: number): string {
    if (quantity === 0) return 'out-of-stock';
    if (quantity < 10) return 'low-stock';
    return 'in-stock';
  }

  viewStoreDetails(store: Store) {
    console.log('View store details:', store);
  }

  viewItemDetails(item: InventoryItem) {
    console.log('View item details:', item);
  }
}
