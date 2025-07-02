# Mogulz Enterprise Platform

A comprehensive enterprise platform that serves as a "Facebook for companies" with complete business management features including user management, inventory, social networking, HR, payroll, and job postings.

## 🚀 Features

### Core Features
- **Role-based Access Control**: MANAGER, CEO, HR, EMPLOYEE roles with different permissions
- **Company Social Network**: Internal social feed for company updates and communication
- **Public Company Pages**: Facebook-like pages for companies to showcase themselves
- **Job Posting System**: Post jobs and manage applications
- **Employee Rating System**: Peer-to-peer employee rating system

### Management Features (MANAGER/CEO/HR only)
- **User Management**: Manage employees and departments
- **Contact Management**: Manage suppliers and customers
- **Product & Inventory Management**: Virtual warehouse with stock tracking
- **Store Management**: Create and manage virtual stores
- **Organigram**: Visual organizational chart
- **Payroll System**: Salary processing and management
- **Company Analytics**: Dashboard with company statistics

### Employee Features
- **Social Feed**: View company posts and updates
- **Job Applications**: Apply to job postings
- **Employee Rating**: Rate other employees
- **Company Directory**: Browse company pages

## 🏗️ Architecture

### Backend (Go Microservices)
- **API Gateway**: Routes requests and handles CORS (Port 8080)
- **Authentication Service**: User registration/login (Port 8081)
- **User Service**: User/department/contact management (Port 8082)
- **Product Service**: Product/store/inventory management (Port 8083)
- **Social Service**: Posts/comments/company pages (Port 8084)
- **Jobs Service**: Job postings and applications (Port 8085)
- **Finance Service**: Salary and payroll management (Port 8086)

### Frontend (Angular)
- Modern Angular 19 application
- Standalone components
- Role-based routing and UI
- Responsive design
- Material-inspired UI

### Infrastructure
- **PostgreSQL**: Primary database
- **RabbitMQ**: Inter-service messaging
- **Docker**: Containerized deployment
- **Nginx**: Frontend web server and reverse proxy

## 🛠️ Getting Started

### Prerequisites
- Docker and Docker Compose
- Node.js 18+ (for local development)
- Go 1.21+ (for local development)

### Quick Start with Docker

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd mogulz
   ```

2. **Start all services**
   ```bash
   docker-compose up -d
   ```

3. **Access the application**
   - Frontend: http://localhost:4200
   - API Gateway: http://localhost:8080
   - RabbitMQ Management: http://localhost:15672 (admin/admin)

### Local Development

#### Backend Services
```bash
cd backend

# Install dependencies
go mod tidy

# Set up environment variables
cp .env.example .env

# Run individual services
go run gateway/main.go          # Port 8080
go run services/auth/main.go    # Port 8081
go run services/users/main.go   # Port 8082
# ... etc
```

#### Frontend
```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm start

# Access at http://localhost:4200
```

## 📊 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/validate` - Token validation

### Users & HR
- `GET /api/users` - List users
- `GET /api/departments` - List departments
- `POST /api/departments` - Create department
- `GET /api/contacts` - List contacts (suppliers/customers)
- `POST /api/ratings` - Rate an employee

### Products & Warehouse
- `GET /api/products` - List products
- `POST /api/products` - Create product
- `GET /api/stores` - List stores
- `GET /api/inventory` - Inventory overview

### Social Network
- `GET /api/feed` - Public company feed
- `GET /api/posts` - Company posts
- `POST /api/posts` - Create post
- `GET /api/companies` - Company pages

### Jobs
- `GET /api/jobs` - List job postings
- `POST /api/jobs` - Create job posting
- `POST /api/applications` - Apply to job
- `GET /api/applications` - List applications

### Finance
- `GET /api/salaries` - List salaries
- `POST /api/salaries` - Process salary
- `GET /api/payroll` - Payroll report

## 🔐 User Roles & Permissions

### EMPLOYEE
- View social feed and company pages
- Apply to job postings
- Rate other employees
- View own salary information

### MANAGER
- All employee permissions
- Manage team members
- Manage products and inventory
- View department analytics

### HR
- All manager permissions
- Manage all employees
- Process salaries and payroll
- Manage contacts and organigram
- Post job openings

### CEO
- Full access to all features
- Company-wide analytics
- Manage company page
- Strategic oversight tools

## 🐳 Docker Services

The platform consists of these Docker services:

- **postgres**: PostgreSQL database
- **rabbitmq**: Message broker with management UI
- **gateway**: API Gateway service
- **auth-service**: Authentication microservice
- **user-service**: User management microservice
- **product-service**: Product/inventory microservice
- **social-service**: Social network microservice
- **jobs-service**: Job posting microservice
- **finance-service**: Payroll microservice
- **frontend**: Angular application with Nginx

## 🔧 Configuration

### Environment Variables
Key environment variables (see `backend/.env`):

- `DATABASE_URL`: PostgreSQL connection string
- `RABBITMQ_URL`: RabbitMQ connection string
- `JWT_SECRET`: Secret key for JWT tokens
- Service ports and URLs for inter-service communication

### Database Schema
The platform uses PostgreSQL with the following main entities:
- Users, Companies, Departments
- Products, Stores, Inventory
- Posts, Comments, Company Pages
- Job Postings, Applications
- Salaries, Ratings, Contacts

## 🚀 Deployment

### Production Deployment
1. Update environment variables for production
2. Configure proper PostgreSQL and RabbitMQ instances
3. Set up SSL certificates
4. Deploy using Docker Compose or Kubernetes

### Scaling
- Each microservice can be scaled independently
- Use load balancers for high availability
- Database can be clustered for better performance

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Check the documentation
- Review the API endpoints

---

**Built with ❤️ for modern enterprises**