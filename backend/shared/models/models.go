package models

import (
	"time"
	"gorm.io/gorm"
)

type User struct {
	ID          uint      `json:"id" gorm:"primaryKey"`
	Email       string    `json:"email" gorm:"unique;not null"`
	Password    string    `json:"-" gorm:"not null"`
	FirstName   string    `json:"firstName" gorm:"not null"`
	LastName    string    `json:"lastName" gorm:"not null"`
	Role        UserRole  `json:"role" gorm:"type:varchar(20);default:'EMPLOYEE'"`
	CompanyID   uint      `json:"companyId"`
	Company     Company   `json:"company,omitempty" gorm:"foreignKey:CompanyID"`
	DepartmentID *uint    `json:"departmentId,omitempty"`
	Department  *Department `json:"department,omitempty" gorm:"foreignKey:DepartmentID"`
	IsActive    bool      `json:"isActive" gorm:"default:true"`
	CreatedAt   time.Time `json:"createdAt"`
	UpdatedAt   time.Time `json:"updatedAt"`
	DeletedAt   gorm.DeletedAt `json:"-" gorm:"index"`
}

type UserRole string

const (
	RoleManager  UserRole = "MANAGER"
	RoleCEO      UserRole = "CEO"
	RoleHR       UserRole = "HR"
	RoleEmployee UserRole = "EMPLOYEE"
)

type Company struct {
	ID          uint      `json:"id" gorm:"primaryKey"`
	Name        string    `json:"name" gorm:"not null"`
	Description string    `json:"description"`
	Logo        string    `json:"logo"`
	Website     string    `json:"website"`
	Industry    string    `json:"industry"`
	Size        string    `json:"size"`
	Location    string    `json:"location"`
	FoundedYear int       `json:"foundedYear"`
	CreatedAt   time.Time `json:"createdAt"`
	UpdatedAt   time.Time `json:"updatedAt"`
	DeletedAt   gorm.DeletedAt `json:"-" gorm:"index"`
}

type Department struct {
	ID          uint      `json:"id" gorm:"primaryKey"`
	Name        string    `json:"name" gorm:"not null"`
	Description string    `json:"description"`
	CompanyID   uint      `json:"companyId"`
	Company     Company   `json:"company,omitempty" gorm:"foreignKey:CompanyID"`
	ManagerID   *uint     `json:"managerId,omitempty"`
	Manager     *User     `json:"manager,omitempty" gorm:"foreignKey:ManagerID"`
	CreatedAt   time.Time `json:"createdAt"`
	UpdatedAt   time.Time `json:"updatedAt"`
	DeletedAt   gorm.DeletedAt `json:"-" gorm:"index"`
}

type Contact struct {
	ID          uint        `json:"id" gorm:"primaryKey"`
	Name        string      `json:"name" gorm:"not null"`
	Email       string      `json:"email"`
	Phone       string      `json:"phone"`
	Company     string      `json:"company"`
	Type        ContactType `json:"type" gorm:"type:varchar(20)"`
	CompanyID   uint        `json:"companyId"`
	CreatedBy   uint        `json:"createdBy"`
	CreatedAt   time.Time   `json:"createdAt"`
	UpdatedAt   time.Time   `json:"updatedAt"`
	DeletedAt   gorm.DeletedAt `json:"-" gorm:"index"`
}

type ContactType string

const (
	ContactTypeSupplier ContactType = "SUPPLIER"
	ContactTypeCustomer ContactType = "CUSTOMER"
)

type Product struct {
	ID          uint      `json:"id" gorm:"primaryKey"`
	Name        string    `json:"name" gorm:"not null"`
	Description string    `json:"description"`
	SKU         string    `json:"sku" gorm:"unique;not null"`
	Price       float64   `json:"price"`
	Cost        float64   `json:"cost"`
	Quantity    int       `json:"quantity"`
	Category    string    `json:"category"`
	ImageURL    string    `json:"imageUrl"`
	CompanyID   uint      `json:"companyId"`
	CreatedBy   uint      `json:"createdBy"`
	CreatedAt   time.Time `json:"createdAt"`
	UpdatedAt   time.Time `json:"updatedAt"`
	DeletedAt   gorm.DeletedAt `json:"-" gorm:"index"`
}

type Store struct {
	ID          uint      `json:"id" gorm:"primaryKey"`
	Name        string    `json:"name" gorm:"not null"`
	Description string    `json:"description"`
	Location    string    `json:"location"`
	ManagerID   uint      `json:"managerId"`
	Manager     User      `json:"manager,omitempty" gorm:"foreignKey:ManagerID"`
	CompanyID   uint      `json:"companyId"`
	IsActive    bool      `json:"isActive" gorm:"default:true"`
	CreatedAt   time.Time `json:"createdAt"`
	UpdatedAt   time.Time `json:"updatedAt"`
	DeletedAt   gorm.DeletedAt `json:"-" gorm:"index"`
}

type Rating struct {
	ID         uint      `json:"id" gorm:"primaryKey"`
	RaterID    uint      `json:"raterId"`
	Rater      User      `json:"rater,omitempty" gorm:"foreignKey:RaterID"`
	RatedID    uint      `json:"ratedId"`
	Rated      User      `json:"rated,omitempty" gorm:"foreignKey:RatedID"`
	Score      int       `json:"score" gorm:"check:score >= 1 AND score <= 5"`
	Comment    string    `json:"comment"`
	CompanyID  uint      `json:"companyId"`
	CreatedAt  time.Time `json:"createdAt"`
	UpdatedAt  time.Time `json:"updatedAt"`
}

type Salary struct {
	ID          uint      `json:"id" gorm:"primaryKey"`
	UserID      uint      `json:"userId"`
	User        User      `json:"user,omitempty" gorm:"foreignKey:UserID"`
	Amount      float64   `json:"amount"`
	Month       int       `json:"month"`
	Year        int       `json:"year"`
	Bonus       float64   `json:"bonus"`
	Deductions  float64   `json:"deductions"`
	NetAmount   float64   `json:"netAmount"`
	ProcessedBy uint      `json:"processedBy"`
	ProcessedAt *time.Time `json:"processedAt,omitempty"`
	CompanyID   uint      `json:"companyId"`
	CreatedAt   time.Time `json:"createdAt"`
	UpdatedAt   time.Time `json:"updatedAt"`
}

type Post struct {
	ID          uint      `json:"id" gorm:"primaryKey"`
	Title       string    `json:"title" gorm:"not null"`
	Content     string    `json:"content" gorm:"not null"`
	ImageURL    string    `json:"imageUrl"`
	AuthorID    uint      `json:"authorId"`
	Author      User      `json:"author,omitempty" gorm:"foreignKey:AuthorID"`
	CompanyID   uint      `json:"companyId"`
	LikesCount  int       `json:"likesCount" gorm:"default:0"`
	IsVisible   bool      `json:"isVisible" gorm:"default:true"`
	CreatedAt   time.Time `json:"createdAt"`
	UpdatedAt   time.Time `json:"updatedAt"`
	DeletedAt   gorm.DeletedAt `json:"-" gorm:"index"`
}

type JobPosting struct {
	ID            uint      `json:"id" gorm:"primaryKey"`
	Title         string    `json:"title" gorm:"not null"`
	Description   string    `json:"description" gorm:"not null"`
	Requirements  string    `json:"requirements"`
	Location      string    `json:"location"`
	SalaryRange   string    `json:"salaryRange"`
	DepartmentID  uint      `json:"departmentId"`
	Department    Department `json:"department,omitempty" gorm:"foreignKey:DepartmentID"`
	CompanyID     uint      `json:"companyId"`
	PostedBy      uint      `json:"postedBy"`
	IsActive      bool      `json:"isActive" gorm:"default:true"`
	ApplicationsCount int   `json:"applicationsCount" gorm:"default:0"`
	CreatedAt     time.Time `json:"createdAt"`
	UpdatedAt     time.Time `json:"updatedAt"`
	DeletedAt     gorm.DeletedAt `json:"-" gorm:"index"`
}

type JobApplication struct {
	ID           uint        `json:"id" gorm:"primaryKey"`
	JobPostingID uint        `json:"jobPostingId"`
	JobPosting   JobPosting  `json:"jobPosting,omitempty" gorm:"foreignKey:JobPostingID"`
	ApplicantID  uint        `json:"applicantId"`
	Applicant    User        `json:"applicant,omitempty" gorm:"foreignKey:ApplicantID"`
	CoverLetter  string      `json:"coverLetter"`
	ResumeURL    string      `json:"resumeUrl"`
	Status       ApplicationStatus `json:"status" gorm:"type:varchar(20);default:'PENDING'"`
	AppliedAt    time.Time   `json:"appliedAt"`
	UpdatedAt    time.Time   `json:"updatedAt"`
}

type ApplicationStatus string

const (
	StatusPending  ApplicationStatus = "PENDING"
	StatusReviewed ApplicationStatus = "REVIEWED"
	StatusAccepted ApplicationStatus = "ACCEPTED"
	StatusRejected ApplicationStatus = "REJECTED"
)
