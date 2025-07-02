import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthService } from './auth.service';

export interface JobPosting {
  id: number;
  title: string;
  description: string;
  requirements: string;
  location: string;
  salaryRange: string;
  departmentId: number;
  companyId: number;
  postedBy: number;
  isActive: boolean;
  applicationsCount: number;
  createdAt: string;
}

export interface JobApplication {
  id: number;
  jobPostingId: number;
  applicantId: number;
  coverLetter: string;
  resumeUrl: string;
  status: 'PENDING' | 'REVIEWED' | 'ACCEPTED' | 'REJECTED';
  appliedAt: string;
}

@Injectable({
  providedIn: 'root'
})
export class JobService {
  private apiUrl = 'http://localhost:8080/api';

  constructor(
    private http: HttpClient,
    private authService: AuthService
  ) { }

  // Job posting endpoints
  getJobPostings(companyId?: number, location?: string, department?: string): Observable<JobPosting[]> {
    let params = '';
    if (companyId) params += `companyId=${companyId}&`;
    if (location) params += `location=${location}&`;
    if (department) params += `department=${department}&`;
    
    return this.http.get<JobPosting[]>(`${this.apiUrl}/jobs?${params}`, {
      headers: this.authService.getHttpHeaders()
    });
  }

  getJobPosting(id: number): Observable<JobPosting> {
    return this.http.get<JobPosting>(`${this.apiUrl}/jobs/${id}`, {
      headers: this.authService.getHttpHeaders()
    });
  }

  createJobPosting(job: Partial<JobPosting>): Observable<JobPosting> {
    return this.http.post<JobPosting>(`${this.apiUrl}/jobs`, job, {
      headers: this.authService.getHttpHeaders()
    });
  }

  updateJobPosting(id: number, job: Partial<JobPosting>): Observable<JobPosting> {
    return this.http.put<JobPosting>(`${this.apiUrl}/jobs/${id}`, job, {
      headers: this.authService.getHttpHeaders()
    });
  }

  deleteJobPosting(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/jobs/${id}`, {
      headers: this.authService.getHttpHeaders()
    });
  }

  // Job application endpoints
  getJobApplications(jobId?: number, applicantId?: number, status?: string): Observable<JobApplication[]> {
    let params = '';
    if (jobId) params += `jobId=${jobId}&`;
    if (applicantId) params += `applicantId=${applicantId}&`;
    if (status) params += `status=${status}&`;
    
    return this.http.get<JobApplication[]>(`${this.apiUrl}/applications?${params}`, {
      headers: this.authService.getHttpHeaders()
    });
  }

  createJobApplication(application: Partial<JobApplication>): Observable<JobApplication> {
    return this.http.post<JobApplication>(`${this.apiUrl}/applications`, application, {
      headers: this.authService.getHttpHeaders()
    });
  }

  updateJobApplication(id: number, status: string): Observable<JobApplication> {
    return this.http.put<JobApplication>(`${this.apiUrl}/applications/${id}`, { status }, {
      headers: this.authService.getHttpHeaders()
    });
  }

  // Stats
  getJobStats(companyId: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/jobs/stats?companyId=${companyId}`, {
      headers: this.authService.getHttpHeaders()
    });
  }
}
