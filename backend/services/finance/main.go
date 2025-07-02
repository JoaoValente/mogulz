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

type Salary struct {
	ID          uint       `json:"id" gorm:"primaryKey"`
	UserID      uint       `json:"userId"`
	Amount      float64    `json:"amount"`
	Month       int        `json:"month"`
	Year        int        `json:"year"`
	Bonus       float64    `json:"bonus"`
	Deductions  float64    `json:"deductions"`
	NetAmount   float64    `json:"netAmount"`
	ProcessedBy uint       `json:"processedBy"`
	ProcessedAt *time.Time `json:"processedAt,omitempty"`
	CompanyID   uint       `json:"companyId"`
	CreatedAt   time.Time  `json:"createdAt"`
	UpdatedAt   time.Time  `json:"updatedAt"`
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

	db.AutoMigrate(&Salary{})
}

// Salary endpoints
func getSalaries(c *gin.Context) {
	companyID := c.Query("companyId")
	userID := c.Query("userId")
	year := c.Query("year")
	month := c.Query("month")
	
	var salaries []Salary
	query := db.Model(&Salary{}).Order("year DESC, month DESC")
	
	if companyID != "" {
		query = query.Where("company_id = ?", companyID)
	}
	if userID != "" {
		query = query.Where("user_id = ?", userID)
	}
	if year != "" {
		query = query.Where("year = ?", year)
	}
	if month != "" {
		query = query.Where("month = ?", month)
	}
	
	if err := query.Find(&salaries).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to fetch salaries"})
		return
	}
	
	c.JSON(http.StatusOK, salaries)
}

func createSalary(c *gin.Context) {
	var salary Salary
	if err := c.ShouldBindJSON(&salary); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	
	// Calculate net amount
	salary.NetAmount = salary.Amount + salary.Bonus - salary.Deductions
	
	// Check if salary already exists for this user/month/year
	var existingSalary Salary
	if err := db.Where("user_id = ? AND month = ? AND year = ?", 
		salary.UserID, salary.Month, salary.Year).First(&existingSalary).Error; err == nil {
		c.JSON(http.StatusConflict, gin.H{"error": "Salary already exists for this period"})
		return
	}
	
	if err := db.Create(&salary).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to create salary"})
		return
	}
	
	c.JSON(http.StatusCreated, salary)
}

func updateSalary(c *gin.Context) {
	id := c.Param("id")
	var salary Salary
	
	if err := db.First(&salary, id).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Salary not found"})
		return
	}
	
	if err := c.ShouldBindJSON(&salary); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	
	// Recalculate net amount
	salary.NetAmount = salary.Amount + salary.Bonus - salary.Deductions
	
	if err := db.Save(&salary).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to update salary"})
		return
	}
	
	c.JSON(http.StatusOK, salary)
}

func processSalary(c *gin.Context) {
	id := c.Param("id")
	var salary Salary
	
	if err := db.First(&salary, id).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Salary not found"})
		return
	}
	
	now := time.Now()
	salary.ProcessedAt = &now
	
	if err := db.Save(&salary).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to process salary"})
		return
	}
	
	c.JSON(http.StatusOK, gin.H{"message": "Salary processed successfully", "salary": salary})
}

func getSalaryStats(c *gin.Context) {
	companyID := c.Query("companyId")
	year := c.Query("year")
	
	if companyID == "" {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Company ID is required"})
		return
	}
	
	var totalSalaries, totalProcessed int64
	var totalAmount, totalPaid float64
	
	query := db.Model(&Salary{}).Where("company_id = ?", companyID)
	if year != "" {
		query = query.Where("year = ?", year)
	}
	
	query.Count(&totalSalaries)
	query.Where("processed_at IS NOT NULL").Count(&totalProcessed)
	
	// Sum amounts
	query.Select("COALESCE(SUM(net_amount), 0)").Scan(&totalAmount)
	query.Where("processed_at IS NOT NULL").Select("COALESCE(SUM(net_amount), 0)").Scan(&totalPaid)
	
	// Monthly breakdown
	type MonthlyStats struct {
		Month      int     `json:"month"`
		Count      int64   `json:"count"`
		TotalAmount float64 `json:"totalAmount"`
		Processed  int64   `json:"processed"`
	}
	
	var monthlyStats []MonthlyStats
	db.Raw(`
		SELECT 
			month,
			COUNT(*) as count,
			COALESCE(SUM(net_amount), 0) as total_amount,
			COUNT(CASE WHEN processed_at IS NOT NULL THEN 1 END) as processed
		FROM salaries 
		WHERE company_id = ? AND year = COALESCE(?, EXTRACT(YEAR FROM NOW()))
		GROUP BY month 
		ORDER BY month
	`, companyID, year).Scan(&monthlyStats)
	
	stats := gin.H{
		"totalSalaries":  totalSalaries,
		"totalProcessed": totalProcessed,
		"totalAmount":    totalAmount,
		"totalPaid":      totalPaid,
		"monthlyStats":   monthlyStats,
	}
	
	c.JSON(http.StatusOK, stats)
}

func getPayroll(c *gin.Context) {
	companyID := c.Query("companyId")
	month := c.Query("month")
	year := c.Query("year")
	
	if companyID == "" || month == "" || year == "" {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Company ID, month, and year are required"})
		return
	}
	
	type PayrollItem struct {
		UserID     uint    `json:"userId"`
		FirstName  string  `json:"firstName"`
		LastName   string  `json:"lastName"`
		Email      string  `json:"email"`
		Department string  `json:"department"`
		Amount     float64 `json:"amount"`
		Bonus      float64 `json:"bonus"`
		Deductions float64 `json:"deductions"`
		NetAmount  float64 `json:"netAmount"`
		Processed  bool    `json:"processed"`
	}
	
	var payroll []PayrollItem
	
	// This would typically join with users table - simplified for demo
	db.Raw(`
		SELECT 
			s.user_id,
			'John' as first_name,
			'Doe' as last_name,
			'john@example.com' as email,
			'Engineering' as department,
			s.amount,
			s.bonus,
			s.deductions,
			s.net_amount,
			CASE WHEN s.processed_at IS NOT NULL THEN true ELSE false END as processed
		FROM salaries s
		WHERE s.company_id = ? AND s.month = ? AND s.year = ?
		ORDER BY s.user_id
	`, companyID, month, year).Scan(&payroll)
	
	c.JSON(http.StatusOK, payroll)
}

func healthCheck(c *gin.Context) {
	c.JSON(http.StatusOK, gin.H{
		"service": "finance",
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
	
	// Salary routes
	r.GET("/api/salaries", getSalaries)
	r.POST("/api/salaries", createSalary)
	r.PUT("/api/salaries/:id", updateSalary)
	r.POST("/api/salaries/:id/process", processSalary)
	
	// Stats and reports
	r.GET("/api/salaries/stats", getSalaryStats)
	r.GET("/api/payroll", getPayroll)

	port := os.Getenv("FINANCE_PORT")
	if port == "" {
		port = "8086"
	}

	log.Printf("Finance service starting on port %s", port)
	log.Fatal(r.Run(":" + port))
}
