import { Routes } from '@angular/router';
import { AuthGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { 
    path: 'login', 
    loadComponent: () => import('./components/auth/login/login.component').then(m => m.LoginComponent)
  },
  { 
    path: 'register', 
    loadComponent: () => import('./components/auth/register/register.component').then(m => m.RegisterComponent)
  },
  { 
    path: 'dashboard', 
    loadComponent: () => import('./components/dashboard/dashboard.component').then(m => m.DashboardComponent),
    //canActivate: [AuthGuard]
  },
  { 
    path: 'users', 
    loadComponent: () => import('./components/users/users.component').then(m => m.UsersComponent),
    //canActivate: [AuthGuard]
  },
  { 
    path: 'products', 
    loadComponent: () => import('./components/products/products.component').then(m => m.ProductsComponent),
    //canActivate: [AuthGuard]
  },
  { 
    path: 'warehouse', 
    loadComponent: () => import('./components/warehouse/warehouse.component').then(m => m.WarehouseComponent),
    //canActivate: [AuthGuard]
  },
  { 
    path: 'social', 
    loadComponent: () => import('./components/social/social.component').then(m => m.SocialComponent),
    //canActivate: [AuthGuard]
  },
  { 
    path: 'jobs', 
    loadComponent: () => import('./components/jobs/jobs.component').then(m => m.JobsComponent),
    //canActivate: [AuthGuard]
  },
  { 
    path: 'contacts', 
    loadComponent: () => import('./components/contacts/contacts.component').then(m => m.ContactsComponent),
    //canActivate: [AuthGuard]
  },
  { 
    path: 'organigram', 
    loadComponent: () => import('./components/organigram/organigram.component').then(m => m.OrganigramComponent),
    //canActivate: [AuthGuard]
  },
  { 
    path: 'company', 
    loadComponent: () => import('./components/company/company.component').then(m => m.CompanyComponent),
    //canActivate: [AuthGuard]
  },
  { 
    path: 'salaries', 
    loadComponent: () => import('./components/salaries/salaries.component').then(m => m.SalariesComponent),
    //canActivate: [AuthGuard]
  },
  { path: '**', redirectTo: '/dashboard' }
];
