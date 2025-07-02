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

type User struct {
	ID           uint        `json:"id" gorm:"primaryKey"`
	Email        string      `json:"email" gorm:"unique;not null"`
	FirstName    string      `json:"firstName" gorm:"not null"`
	LastName     string      `json:"lastName" gorm:"not null"`
	Role         string      `json:"role" gorm:"default:'EMPLOYEE'"`
	CompanyID    uint        `json:"companyId"`
	DepartmentID *uint       `json:"departmentId,omitempty"`
	Department   *Department `json:"department,omitempty" gorm:"foreignKey:DepartmentID"`
	IsActive     bool        `json:"isActive" gorm:"default:true"`
	CreatedAt    time.Time   `json:"createdAt"`
	UpdatedAt    time.Time   `json:"updatedAt"`
}

type Department struct {
	ID        uint      `json:"id" gorm:"primaryKey"`
	Name      string    `json:"name" gorm:"not null"`
	CompanyID uint      `json:"companyId"`
	ManagerID *uint     `json:"managerId,omitempty"`
	CreatedAt time.Time `json:"createdAt"`
	UpdatedAt time.Time `json:"updatedAt"`
}

type Rating struct {
	ID        uint      `json:"id" gorm:"primaryKey"`
	RaterID   uint      `json:"raterId"`
	RatedID   uint      `json:"ratedId"`
	Score     int       `json:"score" gorm:"check:score >= 1 AND score <= 5"`
	Comment   string    `json:"comment"`
	CompanyID uint      `json:"companyId"`
	CreatedAt time.Time `json:"createdAt"`
	UpdatedAt time.Time `json:"updatedAt"`
}

type Contact struct {
	ID        uint      `json:"id" gorm:"primaryKey"`
	Name      string    `json:"name" gorm:"not null"`
	Email     string    `json:"email"`
	Phone     string    `json:"phone"`
	Company   string    `json:"company"`
	Type      string    `json:"type"`
	CompanyID uint      `json:"companyId"`
	CreatedBy uint      `json:"createdBy"`
	CreatedAt time.Time `json:"createdAt"`
	UpdatedAt time.Time `json:"updatedAt"`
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

	db.AutoMigrate(&User{}, &Department{}, &Rating{}, &Contact{})
}

// User endpoints
func getUsers(c *gin.Context) {
	companyID := c.Query("companyId")
	var users []User
	
	query := db.Preload("Department")
	if companyID != "" {
		query = query.Where("company_id = ?", companyID)
	}
	
	if err := query.Find(&users).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to fetch users"})
		return
	}
	
	c.JSON(http.StatusOK, users)
}

func getUser(c *gin.Context) {
	id := c.Param("id")
	var user User
	
	if err := db.Preload("Department").First(&user, id).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "User not found"})
		return
	}
	
	c.JSON(http.StatusOK, user)
}

func updateUser(c *gin.Context) {
	id := c.Param("id")
	var user User
	
	if err := db.First(&user, id).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "User not found"})
		return
	}
	
	if err := c.ShouldBindJSON(&user); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	
	if err := db.Save(&user).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to update user"})
		return
	}
	
	c.JSON(http.StatusOK, user)
}

// Department endpoints
func getDepartments(c *gin.Context) {
	companyID := c.Query("companyId")
	var departments []Department
	
	query := db.Model(&Department{})
	if companyID != "" {
		query = query.Where("company_id = ?", companyID)
	}
	
	if err := query.Find(&departments).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to fetch departments"})
		return
	}
	
	c.JSON(http.StatusOK, departments)
}

func createDepartment(c *gin.Context) {
	var department Department
	if err := c.ShouldBindJSON(&department); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	
	if err := db.Create(&department).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to create department"})
		return
	}
	
	c.JSON(http.StatusCreated, department)
}

func updateDepartment(c *gin.Context) {
	id := c.Param("id")
	var department Department
	
	if err := db.First(&department, id).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Department not found"})
		return
	}
	
	if err := c.ShouldBindJSON(&department); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	
	if err := db.Save(&department).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to update department"})
		return
	}
	
	c.JSON(http.StatusOK, department)
}

func deleteDepartment(c *gin.Context) {
	id := c.Param("id")
	if err := db.Delete(&Department{}, id).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to delete department"})
		return
	}
	
	c.JSON(http.StatusOK, gin.H{"message": "Department deleted successfully"})
}

// Rating endpoints
func createRating(c *gin.Context) {
	var rating Rating
	if err := c.ShouldBindJSON(&rating); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	
	// Check if rating already exists
	var existingRating Rating
	if err := db.Where("rater_id = ? AND rated_id = ?", rating.RaterID, rating.RatedID).First(&existingRating).Error; err == nil {
		c.JSON(http.StatusConflict, gin.H{"error": "Rating already exists"})
		return
	}
	
	if err := db.Create(&rating).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to create rating"})
		return
	}
	
	c.JSON(http.StatusCreated, rating)
}

func getRatings(c *gin.Context) {
	ratedID := c.Query("ratedId")
	var ratings []Rating
	
	query := db.Model(&Rating{})
	if ratedID != "" {
		query = query.Where("rated_id = ?", ratedID)
	}
	
	if err := query.Find(&ratings).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to fetch ratings"})
		return
	}
	
	c.JSON(http.StatusOK, ratings)
}

// Contact endpoints
func getContacts(c *gin.Context) {
	companyID := c.Query("companyId")
	contactType := c.Query("type")
	var contacts []Contact
	
	query := db.Model(&Contact{})
	if companyID != "" {
		query = query.Where("company_id = ?", companyID)
	}
	if contactType != "" {
		query = query.Where("type = ?", contactType)
	}
	
	if err := query.Find(&contacts).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to fetch contacts"})
		return
	}
	
	c.JSON(http.StatusOK, contacts)
}

func createContact(c *gin.Context) {
	var contact Contact
	if err := c.ShouldBindJSON(&contact); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	
	if err := db.Create(&contact).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to create contact"})
		return
	}
	
	c.JSON(http.StatusCreated, contact)
}

func updateContact(c *gin.Context) {
	id := c.Param("id")
	var contact Contact
	
	if err := db.First(&contact, id).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Contact not found"})
		return
	}
	
	if err := c.ShouldBindJSON(&contact); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	
	if err := db.Save(&contact).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to update contact"})
		return
	}
	
	c.JSON(http.StatusOK, contact)
}

func deleteContact(c *gin.Context) {
	id := c.Param("id")
	if err := db.Delete(&Contact{}, id).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to delete contact"})
		return
	}
	
	c.JSON(http.StatusOK, gin.H{"message": "Contact deleted successfully"})
}

func healthCheck(c *gin.Context) {
	c.JSON(http.StatusOK, gin.H{
		"service": "users",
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
	
	// User routes
	r.GET("/api/users", getUsers)
	r.GET("/api/users/:id", getUser)
	r.PUT("/api/users/:id", updateUser)
	
	// Department routes
	r.GET("/api/departments", getDepartments)
	r.POST("/api/departments", createDepartment)
	r.PUT("/api/departments/:id", updateDepartment)
	r.DELETE("/api/departments/:id", deleteDepartment)
	
	// Rating routes
	r.GET("/api/ratings", getRatings)
	r.POST("/api/ratings", createRating)
	
	// Contact routes
	r.GET("/api/contacts", getContacts)
	r.POST("/api/contacts", createContact)
	r.PUT("/api/contacts/:id", updateContact)
	r.DELETE("/api/contacts/:id", deleteContact)

	port := os.Getenv("USER_PORT")
	if port == "" {
		port = "8082"
	}

	log.Printf("User service starting on port %s", port)
	log.Fatal(r.Run(":" + port))
}
