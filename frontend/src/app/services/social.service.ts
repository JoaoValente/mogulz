import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthService } from './auth.service';

export interface Post {
  id: number;
  title: string;
  content: string;
  imageUrl?: string;
  authorId: number;
  companyId: number;
  likesCount: number;
  isVisible: boolean;
  createdAt: string;
}

export interface Comment {
  id: number;
  postId: number;
  authorId: number;
  content: string;
  createdAt: string;
}

export interface CompanyPage {
  id: number;
  companyId: number;
  description: string;
  banner?: string;
  logo?: string;
  website?: string;
  industry?: string;
  founded?: number;
  size?: string;
  location?: string;
  stats?: any;
  isActive: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class SocialService {
  private apiUrl = 'http://localhost:8080/api';

  constructor(
    private http: HttpClient,
    private authService: AuthService
  ) { }

  // Post endpoints
  getPosts(companyId?: number): Observable<Post[]> {
    let params = companyId ? `companyId=${companyId}` : '';
    
    return this.http.get<Post[]>(`${this.apiUrl}/posts?${params}`, {
      headers: this.authService.getHttpHeaders()
    });
  }

  getPost(id: number): Observable<{post: Post, comments: Comment[]}> {
    return this.http.get<{post: Post, comments: Comment[]}>(`${this.apiUrl}/posts/${id}`, {
      headers: this.authService.getHttpHeaders()
    });
  }

  createPost(post: Partial<Post>): Observable<Post> {
    return this.http.post<Post>(`${this.apiUrl}/posts`, post, {
      headers: this.authService.getHttpHeaders()
    });
  }

  updatePost(id: number, post: Partial<Post>): Observable<Post> {
    return this.http.put<Post>(`${this.apiUrl}/posts/${id}`, post, {
      headers: this.authService.getHttpHeaders()
    });
  }

  deletePost(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/posts/${id}`, {
      headers: this.authService.getHttpHeaders()
    });
  }

  likePost(id: number): Observable<{liked: boolean}> {
    return this.http.post<{liked: boolean}>(`${this.apiUrl}/posts/${id}/like`, {}, {
      headers: this.authService.getHttpHeaders()
    });
  }

  createComment(comment: Partial<Comment>): Observable<Comment> {
    return this.http.post<Comment>(`${this.apiUrl}/posts/${comment.postId}/comments`, comment, {
      headers: this.authService.getHttpHeaders()
    });
  }

  // Company page endpoints
  getCompanyPages(): Observable<CompanyPage[]> {
    return this.http.get<CompanyPage[]>(`${this.apiUrl}/companies`, {
      headers: this.authService.getHttpHeaders()
    });
  }

  getCompanyPage(companyId: number): Observable<CompanyPage> {
    return this.http.get<CompanyPage>(`${this.apiUrl}/companies/${companyId}`, {
      headers: this.authService.getHttpHeaders()
    });
  }

  createCompanyPage(page: Partial<CompanyPage>): Observable<CompanyPage> {
    return this.http.post<CompanyPage>(`${this.apiUrl}/companies`, page, {
      headers: this.authService.getHttpHeaders()
    });
  }

  updateCompanyPage(companyId: number, page: Partial<CompanyPage>): Observable<CompanyPage> {
    return this.http.put<CompanyPage>(`${this.apiUrl}/companies/${companyId}`, page, {
      headers: this.authService.getHttpHeaders()
    });
  }

  // Feed endpoint
  getFeed(): Observable<Post[]> {
    return this.http.get<Post[]>(`${this.apiUrl}/feed`, {
      headers: this.authService.getHttpHeaders()
    });
  }
}
