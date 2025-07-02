import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { UserService } from '../../services/user.service';

export interface Contact {
  id: number;
  name: string;
  email: string;
  phone: string;
  department: string;
  position: string;
  company: string;
  notes?: string;
  created_at: string;
}

@Component({
  selector: 'app-contacts',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  template: `
    <div class="contacts-container">
      <div class="header">
        <h1>📞 Contact Management</h1>
        <p>Manage company contacts and external partners</p>
      </div>

      <div class="actions-bar">
        <button class="btn btn-primary" (click)="showAddForm = true">
          ➕ Add Contact
        </button>
        <div class="search-bar">
          <input 
            type="text" 
            placeholder="Search contacts..." 
            [(ngModel)]="searchTerm" 
            (input)="filterContacts()"
            class="search-input"
          >
        </div>
      </div>

      <!-- Add Contact Form -->
      <div class="add-form" *ngIf="showAddForm">
        <h3>Add New Contact</h3>
        <form [formGroup]="contactForm" (ngSubmit)="addContact()">
          <div class="form-row">
            <div class="form-group">
              <label>Name *</label>
              <input type="text" formControlName="name" required>
            </div>
            <div class="form-group">
              <label>Email *</label>
              <input type="email" formControlName="email" required>
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label>Phone</label>
              <input type="tel" formControlName="phone">
            </div>
            <div class="form-group">
              <label>Department</label>
              <input type="text" formControlName="department">
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label>Position</label>
              <input type="text" formControlName="position">
            </div>
            <div class="form-group">
              <label>Company</label>
              <input type="text" formControlName="company">
            </div>
          </div>
          <div class="form-group">
            <label>Notes</label>
            <textarea formControlName="notes" rows="3"></textarea>
          </div>
          <div class="form-actions">
            <button type="submit" class="btn btn-primary" [disabled]="!contactForm.valid">
              Save Contact
            </button>
            <button type="button" class="btn btn-secondary" (click)="cancelAdd()">
              Cancel
            </button>
          </div>
        </form>
      </div>

      <!-- Contacts List -->
      <div class="contacts-grid">
        <div class="contact-card" *ngFor="let contact of filteredContacts">
          <div class="contact-header">
            <h3>{{contact.name}}</h3>
            <div class="contact-actions">
              <button class="btn btn-sm" (click)="editContact(contact)">Edit</button>
              <button class="btn btn-sm btn-danger" (click)="deleteContact(contact.id)">Delete</button>
            </div>
          </div>
          <div class="contact-info">
            <div class="info-item">
              <span class="label">📧 Email:</span>
              <a href="mailto:{{contact.email}}">{{contact.email}}</a>
            </div>
            <div class="info-item" *ngIf="contact.phone">
              <span class="label">📱 Phone:</span>
              <a href="tel:{{contact.phone}}">{{contact.phone}}</a>
            </div>
            <div class="info-item" *ngIf="contact.department">
              <span class="label">🏢 Department:</span>
              <span>{{contact.department}}</span>
            </div>
            <div class="info-item" *ngIf="contact.position">
              <span class="label">💼 Position:</span>
              <span>{{contact.position}}</span>
            </div>
            <div class="info-item" *ngIf="contact.company">
              <span class="label">🏬 Company:</span>
              <span>{{contact.company}}</span>
            </div>
            <div class="info-item" *ngIf="contact.notes">
              <span class="label">📝 Notes:</span>
              <span>{{contact.notes}}</span>
            </div>
          </div>
          <div class="contact-footer">
            <small>Added: {{contact.created_at | date:'short'}}</small>
          </div>
        </div>
      </div>

      <div class="empty-state" *ngIf="filteredContacts.length === 0">
        <h3>No contacts found</h3>
        <p *ngIf="searchTerm">Try adjusting your search terms</p>
        <p *ngIf="!searchTerm">Start by adding your first contact</p>
      </div>
    </div>
  `,
  styles: [`
    .contacts-container {
      padding: 32px;
      max-width: 1400px;
      margin: 0 auto;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      min-height: 100vh;
    }

    .header {
      margin-bottom: 40px;
      text-align: center;
      color: white;
    }

    .header h1 {
      margin: 0 0 16px 0;
      color: white;
      font-size: 2.5rem;
      font-weight: 700;
      text-shadow: 0 2px 10px rgba(0,0,0,0.3);
      letter-spacing: -0.5px;
    }

    .header p {
      color: rgba(255,255,255,0.9);
      font-size: 1.1rem;
      margin: 0;
    }

    .actions-bar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 32px;
      flex-wrap: wrap;
      gap: 20px;
      background: rgba(255,255,255,0.1);
      backdrop-filter: blur(10px);
      padding: 24px;
      border-radius: 20px;
      border: 1px solid rgba(255,255,255,0.2);
    }

    .search-bar {
      flex-grow: 1;
      max-width: 400px;
      position: relative;
    }

    .search-input {
      width: 100%;
      padding: 16px 20px 16px 50px;
      border: none;
      border-radius: 25px;
      font-size: 15px;
      background: rgba(255,255,255,0.9);
      backdrop-filter: blur(10px);
      box-shadow: 0 8px 32px rgba(0,0,0,0.1);
      transition: all 0.3s ease;
      outline: none;
    }

    .search-input:focus {
      transform: translateY(-2px);
      box-shadow: 0 12px 40px rgba(0,0,0,0.2);
      background: white;
    }

    .search-bar::before {
      content: '🔍';
      position: absolute;
      left: 18px;
      top: 50%;
      transform: translateY(-50%);
      font-size: 16px;
      z-index: 1;
    }

    .add-form {
      background: rgba(255,255,255,0.95);
      backdrop-filter: blur(20px);
      padding: 32px;
      border-radius: 24px;
      margin-bottom: 32px;
      border: 1px solid rgba(255,255,255,0.3);
      box-shadow: 0 20px 60px rgba(0,0,0,0.1);
      animation: slideIn 0.5s ease-out;
    }

    @keyframes slideIn {
      from {
        opacity: 0;
        transform: translateY(-20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .add-form h3 {
      margin: 0 0 24px 0;
      color: #333;
      font-size: 1.5rem;
      font-weight: 600;
    }

    .form-row {
      display: flex;
      gap: 20px;
      margin-bottom: 20px;
    }

    .form-group {
      flex: 1;
    }

    .form-group label {
      display: block;
      margin-bottom: 8px;
      font-weight: 600;
      color: #555;
      font-size: 14px;
    }

    .form-group input,
    .form-group textarea,
    .form-group select {
      width: 100%;
      padding: 14px 16px;
      border: 2px solid #e1e5e9;
      border-radius: 12px;
      font-size: 15px;
      transition: all 0.3s ease;
      background: #fafbfc;
    }

    .form-group input:focus,
    .form-group textarea:focus {
      outline: none;
      border-color: #667eea;
      background: white;
      transform: translateY(-1px);
      box-shadow: 0 8px 25px rgba(102, 126, 234, 0.15);
    }

    .form-actions {
      margin-top: 32px;
      display: flex;
      gap: 16px;
    }

    .contacts-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(380px, 1fr));
      gap: 24px;
    }

    .contact-card {
      background: rgba(255,255,255,0.95);
      backdrop-filter: blur(20px);
      border: 1px solid rgba(255,255,255,0.3);
      border-radius: 20px;
      padding: 28px;
      box-shadow: 0 20px 60px rgba(0,0,0,0.1);
      transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
      position: relative;
      overflow: hidden;
    }

    .contact-card::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 4px;
      background: linear-gradient(90deg, #667eea, #764ba2);
    }

    .contact-card:hover {
      transform: translateY(-8px) scale(1.02);
      box-shadow: 0 30px 80px rgba(0,0,0,0.2);
    }

    .contact-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 20px;
      padding-bottom: 16px;
      border-bottom: 2px solid rgba(102, 126, 234, 0.1);
    }

    .contact-header h3 {
      margin: 0;
      color: #333;
      font-size: 1.3rem;
      font-weight: 700;
    }

    .contact-actions {
      display: flex;
      gap: 8px;
    }

    .contact-info {
      margin-bottom: 20px;
    }

    .info-item {
      margin-bottom: 12px;
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 8px 0;
    }

    .label {
      font-weight: 600;
      color: #667eea;
      min-width: 90px;
      font-size: 14px;
    }

    .info-item span:not(.label) {
      color: #555;
      font-weight: 500;
    }

    .contact-footer {
      padding-top: 16px;
      border-top: 2px solid rgba(102, 126, 234, 0.1);
      color: #888;
      font-size: 13px;
    }

    .btn {
      padding: 12px 24px;
      border: none;
      border-radius: 12px;
      cursor: pointer;
      text-decoration: none;
      display: inline-block;
      font-weight: 600;
      font-size: 14px;
      transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
      position: relative;
      overflow: hidden;
    }

    .btn::before {
      content: '';
      position: absolute;
      top: 0;
      left: -100%;
      width: 100%;
      height: 100%;
      background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
      transition: left 0.5s;
    }

    .btn:hover::before {
      left: 100%;
    }

    .btn-primary {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      box-shadow: 0 8px 25px rgba(102, 126, 234, 0.3);
    }

    .btn-primary:hover {
      transform: translateY(-2px);
      box-shadow: 0 12px 35px rgba(102, 126, 234, 0.4);
    }

    .btn-secondary {
      background: linear-gradient(135deg, #6c757d 0%, #5a6268 100%);
      color: white;
      box-shadow: 0 8px 25px rgba(108, 117, 125, 0.3);
    }

    .btn-secondary:hover {
      transform: translateY(-2px);
      box-shadow: 0 12px 35px rgba(108, 117, 125, 0.4);
    }

    .btn-danger {
      background: linear-gradient(135deg, #dc3545 0%, #c82333 100%);
      color: white;
      box-shadow: 0 8px 25px rgba(220, 53, 69, 0.3);
    }

    .btn-danger:hover {
      transform: translateY(-2px);
      box-shadow: 0 12px 35px rgba(220, 53, 69, 0.4);
    }

    .btn-sm {
      padding: 8px 16px;
      font-size: 12px;
      border-radius: 8px;
    }

    .btn:disabled {
      opacity: 0.6;
      cursor: not-allowed;
      transform: none !important;
    }

    .empty-state {
      text-align: center;
      padding: 80px 20px;
      color: rgba(255,255,255,0.9);
      background: rgba(255,255,255,0.1);
      backdrop-filter: blur(10px);
      border-radius: 20px;
      border: 1px solid rgba(255,255,255,0.2);
    }

    .empty-state h3 {
      margin-bottom: 16px;
      font-size: 1.5rem;
      font-weight: 600;
    }

    .empty-state p {
      font-size: 1.1rem;
      margin: 8px 0;
    }

    a {
      color: #667eea;
      text-decoration: none;
      font-weight: 500;
      transition: all 0.3s ease;
    }

    a:hover {
      color: #764ba2;
      text-decoration: underline;
    }

    @media (max-width: 768px) {
      .contacts-container {
        padding: 20px;
      }
      
      .contacts-grid {
        grid-template-columns: 1fr;
      }
      
      .form-row {
        flex-direction: column;
      }
      
      .actions-bar {
        flex-direction: column;
        align-items: stretch;
      }
      
      .search-bar {
        max-width: none;
      }
      
      .header h1 {
        font-size: 2rem;
      }
    }

    @media (max-width: 480px) {
      .contact-card {
        padding: 20px;
      }
      
      .contact-header {
        flex-direction: column;
        align-items: flex-start;
        gap: 12px;
      }
      
      .btn {
        padding: 10px 20px;
      }
    }
  `]
})
export class ContactsComponent implements OnInit {
  contacts: Contact[] = [];
  filteredContacts: Contact[] = [];
  searchTerm: string = '';
  showAddForm: boolean = false;
  contactForm: FormGroup;

  constructor(
    private userService: UserService,
    private fb: FormBuilder
  ) {
    this.contactForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: [''],
      department: [''],
      position: [''],
      company: [''],
      notes: ['']
    });
  }

  ngOnInit() {
    this.loadContacts();
  }

  loadContacts() {
    // Mock data - replace with actual API call
    this.contacts = [
      {
        id: 1,
        name: 'John Smith',
        email: 'john.smith@techcorp.com',
        phone: '+1 (555) 123-4567',
        department: 'Engineering',
        position: 'Senior Developer',
        company: 'TechCorp Solutions',
        notes: 'Lead contact for integration project',
        created_at: '2024-01-15'
      },
      {
        id: 2,
        name: 'Sarah Johnson',
        email: 'sarah.j@marketing-pro.com',
        phone: '+1 (555) 987-6543',
        department: 'Marketing',
        position: 'Marketing Director',
        company: 'Marketing Pro Agency',
        notes: 'Handles our digital marketing campaigns',
        created_at: '2024-02-10'
      },
      {
        id: 3,
        name: 'Mike Chen',
        email: 'mike.chen@supplier.com',
        phone: '+1 (555) 456-7890',
        department: 'Sales',
        position: 'Account Manager',
        company: 'Global Suppliers Inc',
        created_at: '2024-03-05'
      }
    ];
    this.filteredContacts = [...this.contacts];
  }

  filterContacts() {
    if (!this.searchTerm.trim()) {
      this.filteredContacts = [...this.contacts];
      return;
    }

    const term = this.searchTerm.toLowerCase();
    this.filteredContacts = this.contacts.filter(contact =>
      contact.name.toLowerCase().includes(term) ||
      contact.email.toLowerCase().includes(term) ||
      contact.company.toLowerCase().includes(term) ||
      contact.department.toLowerCase().includes(term) ||
      contact.position.toLowerCase().includes(term)
    );
  }

  addContact() {
    if (this.contactForm.valid) {
      const newContact: Contact = {
        id: Date.now(), // Temporary ID generation
        ...this.contactForm.value,
        created_at: new Date().toISOString()
      };
      
      this.contacts.unshift(newContact);
      this.filterContacts();
      this.cancelAdd();
      
      // TODO: Replace with actual API call
      console.log('Adding contact:', newContact);
    }
  }

  editContact(contact: Contact) {
    // TODO: Implement edit functionality
    console.log('Edit contact:', contact);
  }

  deleteContact(contactId: number) {
    if (confirm('Are you sure you want to delete this contact?')) {
      this.contacts = this.contacts.filter(c => c.id !== contactId);
      this.filterContacts();
      // TODO: Replace with actual API call
      console.log('Deleting contact:', contactId);
    }
  }

  cancelAdd() {
    this.showAddForm = false;
    this.contactForm.reset();
  }
}
