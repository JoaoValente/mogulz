import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthService } from './auth.service';

export interface Product {
  id: number;
  name: string;
  description: string;
  sku: string;
  price: number;
  cost: number;
  quantity: number;
  category: string;
  imageUrl: string;
  companyId: number;
  createdBy: number;
}

export interface Store {
  id: number;
  name: string;
  description: string;
  location: string;
  managerId: number;
  companyId: number;
  isActive: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private apiUrl = 'http://localhost:8080/api';

  constructor(
    private http: HttpClient,
    private authService: AuthService
  ) { }

  getProducts(companyId?: number, category?: string): Observable<Product[]> {
    let params = '';
    if (companyId) params += `companyId=${companyId}&`;
    if (category) params += `category=${category}&`;
    
    return this.http.get<Product[]>(`${this.apiUrl}/products?${params}`, {
      headers: this.authService.getHttpHeaders()
    });
  }

  getProduct(id: number): Observable<Product> {
    return this.http.get<Product>(`${this.apiUrl}/products/${id}`, {
      headers: this.authService.getHttpHeaders()
    });
  }

  createProduct(product: Partial<Product>): Observable<Product> {
    return this.http.post<Product>(`${this.apiUrl}/products`, product, {
      headers: this.authService.getHttpHeaders()
    });
  }

  updateProduct(id: number, product: Partial<Product>): Observable<Product> {
    return this.http.put<Product>(`${this.apiUrl}/products/${id}`, product, {
      headers: this.authService.getHttpHeaders()
    });
  }

  deleteProduct(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/products/${id}`, {
      headers: this.authService.getHttpHeaders()
    });
  }

  getStores(companyId?: number): Observable<Store[]> {
    let params = companyId ? `companyId=${companyId}` : '';
    
    return this.http.get<Store[]>(`${this.apiUrl}/stores?${params}`, {
      headers: this.authService.getHttpHeaders()
    });
  }

  createStore(store: Partial<Store>): Observable<Store> {
    return this.http.post<Store>(`${this.apiUrl}/stores`, store, {
      headers: this.authService.getHttpHeaders()
    });
  }

  updateStore(id: number, store: Partial<Store>): Observable<Store> {
    return this.http.put<Store>(`${this.apiUrl}/stores/${id}`, store, {
      headers: this.authService.getHttpHeaders()
    });
  }

  deleteStore(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/stores/${id}`, {
      headers: this.authService.getHttpHeaders()
    });
  }

  getInventory(companyId: number, lowStock?: boolean): Observable<any[]> {
    let params = `companyId=${companyId}`;
    if (lowStock) params += `&lowStock=true`;
    
    return this.http.get<any[]>(`${this.apiUrl}/inventory?${params}`, {
      headers: this.authService.getHttpHeaders()
    });
  }

  updateInventory(data: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/inventory`, data, {
      headers: this.authService.getHttpHeaders()
    });
  }
}
