package main

import (
	"log"
	"net/http"
	"os"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/joho/godotenv"
	"gorm.io/driver/postgres"
	"gorm.io/gorm"
)

type JobPosting struct {
	ID                uint      `json:"id" gorm:"primaryKey"`
	Title             string    `json:"title" gorm:"not null"`
	Description       string    `json:"description" gorm:"not null"`
	Requirements      string    `json:"requirements"`
	Location          string    `json:"location"`
	SalaryRange       string    `json:"salaryRange"`
	DepartmentID      uint      `json:"departmentId"`
	CompanyID         uint      `json:"companyId"`
	PostedBy          uint      `json:"postedBy"`
	IsActive          bool      `json:"isActive" gorm:"default:true"`
	ApplicationsCount int       `json:"applicationsCount" gorm:"default:0"`
	CreatedAt         time.Time `json:"createdAt"`
	UpdatedAt         time.Time `json:"updatedAt"`
}

type JobApplication struct {
	ID           uint      `json:"id" gorm:"primaryKey"`
	JobPostingID uint      `json:"jobPostingId"`
	ApplicantID  uint      `json:"applicantId"`
	CoverLetter  string    `json:"coverLetter"`
	ResumeURL    string    `json:"resumeUrl"`
	Status       string    `json:"status" gorm:"default:'PENDING'"`
	AppliedAt    time.Time `json:"appliedAt"`
	UpdatedAt    time.Time `json:"updatedAt"`
}

var db *gorm.DB

func initDB() {
	dsn := os.Getenv("DATABASE_URL")
	if dsn == "" {
		dsn = "host=localhost user=postgres password=postgres dbname=mogulz port=5432 sslmode=disable"
	}

	var err error
	db, err = gorm.Open(postgres.Open(dsn), &gorm.Config{})
	if err != nil {
		log.Fatal("Failed to connect to database:", err)
	}

	db.AutoMigrate(&JobPosting{}, &JobApplication{})
}

// Job posting endpoints
func getJobPostings(c *gin.Context) {
	companyID := c.Query("companyId")
	location := c.Query("location")
	department := c.Query("department")
	
	var jobs []JobPosting
	query := db.Model(&JobPosting{}).Where("is_active = ?", true).Order("created_at DESC")
	
	if companyID != "" {
		query = query.Where("company_id = ?", companyID)
	}
	if location != "" {
		query = query.Where("location ILIKE ?", "%"+location+"%")
	}
	if department != "" {
		query = query.Where("department_id = ?", department)
	}
	
	if err := query.Find(&jobs).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to fetch job postings"})
		return
	}
	
	c.JSON(http.StatusOK, jobs)
}

func getJobPosting(c *gin.Context) {
	id := c.Param("id")
	var job JobPosting
	
	if err := db.First(&job, id).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Job posting not found"})
		return
	}
	
	c.JSON(http.StatusOK, job)
}

func createJobPosting(c *gin.Context) {
	var job JobPosting
	if err := c.ShouldBindJSON(&job); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	
	if err := db.Create(&job).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to create job posting"})
		return
	}
	
	c.JSON(http.StatusCreated, job)
}

func updateJobPosting(c *gin.Context) {
	id := c.Param("id")
	var job JobPosting
	
	if err := db.First(&job, id).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Job posting not found"})
		return
	}
	
	if err := c.ShouldBindJSON(&job); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	
	if err := db.Save(&job).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to update job posting"})
		return
	}
	
	c.JSON(http.StatusOK, job)
}

func deleteJobPosting(c *gin.Context) {
	id := c.Param("id")
	if err := db.Delete(&JobPosting{}, id).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to delete job posting"})
		return
	}
	
	c.JSON(http.StatusOK, gin.H{"message": "Job posting deleted successfully"})
}

// Job application endpoints
func getJobApplications(c *gin.Context) {
	jobID := c.Query("jobId")
	applicantID := c.Query("applicantId")
	status := c.Query("status")
	
	var applications []JobApplication
	query := db.Model(&JobApplication{}).Order("applied_at DESC")
	
	if jobID != "" {
		query = query.Where("job_posting_id = ?", jobID)
	}
	if applicantID != "" {
		query = query.Where("applicant_id = ?", applicantID)
	}
	if status != "" {
		query = query.Where("status = ?", status)
	}
	
	if err := query.Find(&applications).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to fetch job applications"})
		return
	}
	
	c.JSON(http.StatusOK, applications)
}

func createJobApplication(c *gin.Context) {
	var application JobApplication
	if err := c.ShouldBindJSON(&application); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	
	// Check if user already applied for this job
	var existingApp JobApplication
	if err := db.Where("job_posting_id = ? AND applicant_id = ?", 
		application.JobPostingID, application.ApplicantID).First(&existingApp).Error; err == nil {
		c.JSON(http.StatusConflict, gin.H{"error": "Already applied for this job"})
		return
	}
	
	application.AppliedAt = time.Now()
	application.Status = "PENDING"
	
	if err := db.Create(&application).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to create application"})
		return
	}
	
	// Update applications count
	db.Model(&JobPosting{}).Where("id = ?", application.JobPostingID).
		UpdateColumn("applications_count", gorm.Expr("applications_count + 1"))
	
	c.JSON(http.StatusCreated, application)
}

func updateJobApplication(c *gin.Context) {
	id := c.Param("id")
	var application JobApplication
	
	if err := db.First(&application, id).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Job application not found"})
		return
	}
	
	var updateData struct {
		Status string `json:"status"`
	}
	
	if err := c.ShouldBindJSON(&updateData); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	
	application.Status = updateData.Status
	application.UpdatedAt = time.Now()
	
	if err := db.Save(&application).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to update application"})
		return
	}
	
	c.JSON(http.StatusOK, application)
}

func getJobStats(c *gin.Context) {
	companyID := c.Query("companyId")
	
	var totalJobs, activeJobs, totalApplications int64
	
	db.Model(&JobPosting{}).Where("company_id = ?", companyID).Count(&totalJobs)
	db.Model(&JobPosting{}).Where("company_id = ? AND is_active = ?", companyID, true).Count(&activeJobs)
	
	// Get total applications for company jobs
	db.Table("job_applications").
		Joins("JOIN job_postings ON job_applications.job_posting_id = job_postings.id").
		Where("job_postings.company_id = ?", companyID).
		Count(&totalApplications)
	
	stats := gin.H{
		"totalJobs":         totalJobs,
		"activeJobs":        activeJobs,
		"totalApplications": totalApplications,
	}
	
	c.JSON(http.StatusOK, stats)
}

func healthCheck(c *gin.Context) {
	c.JSON(http.StatusOK, gin.H{
		"service": "jobs",
		"status":  "healthy",
		"timestamp": time.Now(),
	})
}

func main() {
	godotenv.Load()
	initDB()

	r := gin.Default()

	// CORS middleware
	r.Use(func(c *gin.Context) {
		c.Header("Access-Control-Allow-Origin", "*")
		c.Header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS")
		c.Header("Access-Control-Allow-Headers", "Content-Type, Authorization")
		
		if c.Request.Method == "OPTIONS" {
			c.AbortWithStatus(204)
			return
		}
		c.Next()
	})

	// Routes
	r.GET("/health", healthCheck)
	
	// Job posting routes
	r.GET("/api/jobs", getJobPostings)
	r.GET("/api/jobs/:id", getJobPosting)
	r.POST("/api/jobs", createJobPosting)
	r.PUT("/api/jobs/:id", updateJobPosting)
	r.DELETE("/api/jobs/:id", deleteJobPosting)
	
	// Job application routes
	r.GET("/api/applications", getJobApplications)
	r.POST("/api/applications", createJobApplication)
	r.PUT("/api/applications/:id", updateJobApplication)
	
	// Stats
	r.GET("/api/jobs/stats", getJobStats)

	port := os.Getenv("JOBS_PORT")
	if port == "" {
		port = "8085"
	}

	log.Printf("Jobs service starting on port %s", port)
	log.Fatal(r.Run(":" + port))
}
