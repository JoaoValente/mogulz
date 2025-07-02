import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthService, User } from './auth.service';

export interface Department {
  id: number;
  name: string;
  description: string;
  companyId: number;
  managerId?: number;
  manager?: User;
}

export interface Rating {
  id: number;
  raterId: number;
  ratedId: number;
  score: number;
  comment: string;
  companyId: number;
}

export interface Contact {
  id: number;
  name: string;
  email: string;
  phone: string;
  company: string;
  type: 'SUPPLIER' | 'CUSTOMER';
  companyId: number;
  createdBy: number;
}

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private apiUrl = 'http://localhost:8080/api';

  constructor(
    private http: HttpClient,
    private authService: AuthService
  ) { }

  // User endpoints
  getUsers(companyId?: number): Observable<User[]> {
    let params = companyId ? `companyId=${companyId}` : '';
    
    return this.http.get<User[]>(`${this.apiUrl}/users?${params}`, {
      headers: this.authService.getHttpHeaders()
    });
  }

  getUser(id: number): Observable<User> {
    return this.http.get<User>(`${this.apiUrl}/users/${id}`, {
      headers: this.authService.getHttpHeaders()
    });
  }

  updateUser(id: number, user: Partial<User>): Observable<User> {
    return this.http.put<User>(`${this.apiUrl}/users/${id}`, user, {
      headers: this.authService.getHttpHeaders()
    });
  }

  // Department endpoints
  getDepartments(companyId?: number): Observable<Department[]> {
    let params = companyId ? `companyId=${companyId}` : '';
    
    return this.http.get<Department[]>(`${this.apiUrl}/departments?${params}`, {
      headers: this.authService.getHttpHeaders()
    });
  }

  createDepartment(department: Partial<Department>): Observable<Department> {
    return this.http.post<Department>(`${this.apiUrl}/departments`, department, {
      headers: this.authService.getHttpHeaders()
    });
  }

  updateDepartment(id: number, department: Partial<Department>): Observable<Department> {
    return this.http.put<Department>(`${this.apiUrl}/departments/${id}`, department, {
      headers: this.authService.getHttpHeaders()
    });
  }

  deleteDepartment(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/departments/${id}`, {
      headers: this.authService.getHttpHeaders()
    });
  }

  // Rating endpoints
  getRatings(ratedId?: number): Observable<Rating[]> {
    let params = ratedId ? `ratedId=${ratedId}` : '';
    
    return this.http.get<Rating[]>(`${this.apiUrl}/ratings?${params}`, {
      headers: this.authService.getHttpHeaders()
    });
  }

  createRating(rating: Partial<Rating>): Observable<Rating> {
    return this.http.post<Rating>(`${this.apiUrl}/ratings`, rating, {
      headers: this.authService.getHttpHeaders()
    });
  }

  // Contact endpoints
  getContacts(companyId?: number, type?: string): Observable<Contact[]> {
    let params = '';
    if (companyId) params += `companyId=${companyId}&`;
    if (type) params += `type=${type}&`;
    
    return this.http.get<Contact[]>(`${this.apiUrl}/contacts?${params}`, {
      headers: this.authService.getHttpHeaders()
    });
  }

  createContact(contact: Partial<Contact>): Observable<Contact> {
    return this.http.post<Contact>(`${this.apiUrl}/contacts`, contact, {
      headers: this.authService.getHttpHeaders()
    });
  }

  updateContact(id: number, contact: Partial<Contact>): Observable<Contact> {
    return this.http.put<Contact>(`${this.apiUrl}/contacts/${id}`, contact, {
      headers: this.authService.getHttpHeaders()
    });
  }

  deleteContact(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/contacts/${id}`, {
      headers: this.authService.getHttpHeaders()
    });
  }
}
