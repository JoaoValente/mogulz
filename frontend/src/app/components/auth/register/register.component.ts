import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  template: `
    <div class="auth-container">
      <div class="auth-background">
        <div class="floating-shapes">
          <div class="shape shape-1"></div>
          <div class="shape shape-2"></div>
          <div class="shape shape-3"></div>
          <div class="shape shape-4"></div>
          <div class="shape shape-5"></div>
        </div>
      </div>
      
      <div class="auth-content">
        <div class="auth-card">
          <div class="auth-header">
            <div class="logo-container">
              <div class="logo">M</div>
            </div>
            <h1>Join Mogulz</h1>
            <p>Create your enterprise account and start your journey</p>
          </div>
          
          <form [formGroup]="registerForm" (ngSubmit)="onSubmit()" class="auth-form">
            <div class="form-row">
              <div class="form-group">
                <label for="firstName">
                  <span class="label-icon">👤</span>
                  First Name
                </label>
                <input 
                  type="text" 
                  id="firstName" 
                  formControlName="firstName" 
                  class="form-control"
                  [class.error]="firstName?.invalid && firstName?.touched"
                  placeholder="Enter your first name"
                >
                <div *ngIf="firstName?.invalid && firstName?.touched" class="error-message">
                  <span *ngIf="firstName?.errors?.['required']">First name is required</span>
                </div>
              </div>
              
              <div class="form-group">
                <label for="lastName">
                  <span class="label-icon">👤</span>
                  Last Name
                </label>
                <input 
                  type="text" 
                  id="lastName" 
                  formControlName="lastName" 
                  class="form-control"
                  [class.error]="lastName?.invalid && lastName?.touched"
                  placeholder="Enter your last name"
                >
                <div *ngIf="lastName?.invalid && lastName?.touched" class="error-message">
                  <span *ngIf="lastName?.errors?.['required']">Last name is required</span>
                </div>
              </div>
            </div>
            
            <div class="form-group">
              <label for="email">
                <span class="label-icon">📧</span>
                Email Address
              </label>
              <input 
                type="email" 
                id="email" 
                formControlName="email" 
                class="form-control"
                [class.error]="email?.invalid && email?.touched"
                placeholder="Enter your email address"
              >
              <div *ngIf="email?.invalid && email?.touched" class="error-message">
                <span *ngIf="email?.errors?.['required']">Email is required</span>
                <span *ngIf="email?.errors?.['email']">Please enter a valid email</span>
              </div>
            </div>
            
            <div class="form-group">
              <label for="password">
                <span class="label-icon">🔒</span>
                Password
              </label>
              <input 
                type="password" 
                id="password" 
                formControlName="password" 
                class="form-control"
                [class.error]="password?.invalid && password?.touched"
                placeholder="Create a strong password"
              >
              <div class="password-requirements">
                <small [class.valid]="password?.value?.length >= 6">
                  ✓ At least 6 characters
                </small>
              </div>
              <div *ngIf="password?.invalid && password?.touched" class="error-message">
                <span *ngIf="password?.errors?.['required']">Password is required</span>
                <span *ngIf="password?.errors?.['minlength']">Password must be at least 6 characters</span>
              </div>
            </div>
            
            <div class="form-group">
              <label for="companyName">
                <span class="label-icon">🏢</span>
                Company Name
                <span class="optional-tag">Optional</span>
              </label>
              <input 
                type="text" 
                id="companyName" 
                formControlName="companyName" 
                class="form-control"
                placeholder="Enter your company name or leave empty"
              >
              <small class="form-hint">Leave empty to join an existing company later</small>
            </div>
            
            <div class="terms-checkbox">
              <label class="checkbox-container">
                <input type="checkbox" required />
                <span class="checkmark"></span>
                I agree to the <a href="#" class="link">Terms of Service</a> and <a href="#" class="link">Privacy Policy</a>
              </label>
            </div>
            
            <div *ngIf="errorMessage" class="error-message global-error">
              <span class="error-icon">⚠️</span>
              {{ errorMessage }}
            </div>
            
            <button 
              type="submit" 
              class="btn btn-primary"
              [disabled]="registerForm.invalid || isLoading"
            >
              <span *ngIf="isLoading" class="loading-spinner"></span>
              <span class="btn-text">{{ isLoading ? 'Creating Account...' : 'Create Account' }}</span>
            </button>
          </form>
          
          <div class="auth-divider">
            <span>or continue with</span>
          </div>
          
          <div class="social-login">
            <button class="social-btn google">
              <span class="social-icon">🌐</span>
              Google
            </button>
            <button class="social-btn microsoft">
              <span class="social-icon">🖥️</span>
              Microsoft
            </button>
          </div>
          
          <div class="auth-footer">
            <p>Already have an account? <a routerLink="/login" class="signin-link">Sign in</a></p>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .auth-container {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
      overflow: hidden;
      padding: 20px 0;
    }

    .auth-background {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: linear-gradient(135deg, #764ba2 0%, #667eea 100%);
      z-index: 1;
    }

    .floating-shapes {
      position: absolute;
      width: 100%;
      height: 100%;
      overflow: hidden;
    }

    .shape {
      position: absolute;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.1);
      animation: float 25s infinite linear;
    }

    .shape-1 {
      width: 100px;
      height: 100px;
      top: 10%;
      left: 15%;
      animation-delay: 0s;
    }

    .shape-2 {
      width: 60px;
      height: 60px;
      top: 70%;
      right: 20%;
      animation-delay: 5s;
    }

    .shape-3 {
      width: 80px;
      height: 80px;
      top: 30%;
      left: 70%;
      animation-delay: 10s;
    }

    .shape-4 {
      width: 120px;
      height: 120px;
      top: 50%;
      left: 5%;
      animation-delay: 15s;
    }

    .shape-5 {
      width: 90px;
      height: 90px;
      top: 80%;
      right: 60%;
      animation-delay: 20s;
    }

    @keyframes float {
      0%, 100% { transform: translateY(0px) rotate(0deg); }
      25% { transform: translateY(-30px) rotate(90deg); }
      50% { transform: translateY(0px) rotate(180deg); }
      75% { transform: translateY(30px) rotate(270deg); }
    }

    .auth-content {
      position: relative;
      z-index: 2;
      width: 100%;
      max-width: 500px;
      padding: 20px;
    }

    .auth-card {
      background: rgba(255, 255, 255, 0.95);
      backdrop-filter: blur(20px);
      border-radius: 24px;
      padding: 40px;
      box-shadow: 0 30px 80px rgba(0, 0, 0, 0.2);
      border: 1px solid rgba(255, 255, 255, 0.2);
      animation: slideUp 0.8s ease-out;
    }

    @keyframes slideUp {
      from {
        opacity: 0;
        transform: translateY(30px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .auth-header {
      text-align: center;
      margin-bottom: 32px;
    }

    .logo-container {
      margin-bottom: 20px;
    }

    .logo {
      width: 60px;
      height: 60px;
      background: linear-gradient(135deg, #764ba2, #667eea);
      border-radius: 16px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-size: 24px;
      font-weight: bold;
      box-shadow: 0 10px 30px rgba(118, 75, 162, 0.3);
      animation: pulse 2s infinite;
    }

    @keyframes pulse {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.05); }
    }

    .auth-header h1 {
      font-size: 2rem;
      font-weight: 700;
      background: linear-gradient(135deg, #764ba2, #667eea);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      margin: 0 0 10px 0;
    }

    .auth-header p {
      color: #6b7280;
      font-size: 1rem;
      margin: 0;
      line-height: 1.5;
    }

    .auth-form {
      margin-bottom: 24px;
    }

    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
      margin-bottom: 24px;
    }

    .form-group {
      margin-bottom: 24px;
    }

    .form-group label {
      display: flex;
      align-items: center;
      gap: 8px;
      font-weight: 600;
      color: #374151;
      margin-bottom: 8px;
      font-size: 0.9rem;
    }

    .label-icon {
      font-size: 1.1rem;
    }

    .optional-tag {
      background: rgba(107, 114, 128, 0.1);
      color: #6b7280;
      font-size: 0.7rem;
      padding: 2px 6px;
      border-radius: 4px;
      font-weight: 400;
      margin-left: 8px;
    }

    .form-control {
      width: 100%;
      padding: 16px 20px;
      border: 2px solid #e5e7eb;
      border-radius: 12px;
      font-size: 1rem;
      transition: all 0.3s ease;
      background: rgba(255, 255, 255, 0.8);
      backdrop-filter: blur(10px);
    }

    .form-control:focus {
      outline: none;
      border-color: #667eea;
      box-shadow: 0 0 0 4px rgba(102, 126, 234, 0.1);
      background: white;
    }

    .form-control.error {
      border-color: #ef4444;
      box-shadow: 0 0 0 4px rgba(239, 68, 68, 0.1);
    }

    .form-control::placeholder {
      color: #9ca3af;
    }

    .form-hint {
      color: #6b7280;
      font-size: 0.8rem;
      margin-top: 4px;
      display: block;
    }

    .password-requirements {
      margin-top: 8px;
    }

    .password-requirements small {
      color: #9ca3af;
      font-size: 0.8rem;
      transition: color 0.3s ease;
    }

    .password-requirements small.valid {
      color: #10b981;
    }

    .terms-checkbox {
      margin-bottom: 24px;
    }

    .checkbox-container {
      display: flex;
      align-items: flex-start;
      font-size: 0.9rem;
      color: #6b7280;
      cursor: pointer;
      position: relative;
      line-height: 1.5;
    }

    .checkbox-container input {
      opacity: 0;
      position: absolute;
    }

    .checkmark {
      width: 18px;
      height: 18px;
      border: 2px solid #d1d5db;
      border-radius: 4px;
      margin-right: 10px;
      margin-top: 2px;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.3s ease;
      flex-shrink: 0;
    }

    .checkbox-container input:checked + .checkmark {
      background: linear-gradient(135deg, #764ba2, #667eea);
      border-color: #667eea;
    }

    .checkbox-container input:checked + .checkmark::after {
      content: '✓';
      color: white;
      font-size: 12px;
      font-weight: bold;
    }

    .link {
      color: #667eea;
      text-decoration: none;
      font-weight: 500;
    }

    .link:hover {
      text-decoration: underline;
    }

    .error-message {
      color: #ef4444;
      font-size: 0.85rem;
      margin-top: 6px;
      display: flex;
      align-items: center;
      gap: 5px;
    }

    .global-error {
      background: rgba(239, 68, 68, 0.1);
      border: 1px solid rgba(239, 68, 68, 0.2);
      border-radius: 8px;
      padding: 12px;
      margin-bottom: 16px;
      font-weight: 500;
    }

    .btn {
      width: 100%;
      padding: 16px 24px;
      border: none;
      border-radius: 12px;
      font-size: 1rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      position: relative;
      overflow: hidden;
    }

    .btn-primary {
      background: linear-gradient(135deg, #764ba2, #667eea);
      color: white;
      box-shadow: 0 10px 30px rgba(118, 75, 162, 0.3);
    }

    .btn-primary:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0 15px 40px rgba(118, 75, 162, 0.4);
    }

    .btn:disabled {
      opacity: 0.7;
      cursor: not-allowed;
      transform: none;
    }

    .loading-spinner {
      width: 20px;
      height: 20px;
      border: 2px solid rgba(255, 255, 255, 0.3);
      border-top: 2px solid white;
      border-radius: 50%;
      animation: spin 1s linear infinite;
    }

    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }

    .auth-divider {
      text-align: center;
      margin: 32px 0;
      position: relative;
    }

    .auth-divider::before {
      content: '';
      position: absolute;
      top: 50%;
      left: 0;
      right: 0;
      height: 1px;
      background: #e5e7eb;
    }

    .auth-divider span {
      background: rgba(255, 255, 255, 0.95);
      padding: 0 16px;
      color: #6b7280;
      font-size: 0.9rem;
    }

    .social-login {
      display: flex;
      gap: 12px;
      margin-bottom: 32px;
    }

    .social-btn {
      flex: 1;
      padding: 12px 16px;
      border: 2px solid #e5e7eb;
      border-radius: 10px;
      background: rgba(255, 255, 255, 0.8);
      color: #374151;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.3s ease;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
    }

    .social-btn:hover {
      border-color: #d1d5db;
      background: white;
      transform: translateY(-1px);
    }

    .social-icon {
      font-size: 1.1rem;
    }

    .auth-footer {
      text-align: center;
    }

    .auth-footer p {
      color: #6b7280;
      margin: 0;
      font-size: 0.9rem;
    }

    .signin-link {
      color: #667eea;
      text-decoration: none;
      font-weight: 600;
      transition: color 0.3s ease;
    }

    .signin-link:hover {
      color: #5a67d8;
    }

    @media (max-width: 640px) {
      .auth-content {
        padding: 15px;
      }
      
      .auth-card {
        padding: 30px 25px;
      }
      
      .auth-header h1 {
        font-size: 1.5rem;
      }
      
      .form-row {
        grid-template-columns: 1fr;
        gap: 0;
      }
      
      .social-login {
        flex-direction: column;
      }
    }
  `]
})
export class RegisterComponent {
  registerForm: FormGroup;
  isLoading = false;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.registerForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      companyName: ['']
    });
  }

  onSubmit() {
    if (this.registerForm.valid) {
      this.isLoading = true;
      this.errorMessage = '';
      
      this.authService.register(this.registerForm.value).subscribe({
        next: (response: any) => {
          this.router.navigate(['/dashboard']);
        },
        error: (error: any) => {
          this.errorMessage = error.error?.error || 'Registration failed';
          this.isLoading = false;
        }
      });
    }
  }

  get firstName() { return this.registerForm.get('firstName'); }
  get lastName() { return this.registerForm.get('lastName'); }
  get email() { return this.registerForm.get('email'); }
  get password() { return this.registerForm.get('password'); }
  get companyName() { return this.registerForm.get('companyName'); }
}
