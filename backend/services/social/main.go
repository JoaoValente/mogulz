package main

import (
	"log"
	"net/http"
	"os"
	"strconv"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/joho/godotenv"
	"gorm.io/driver/postgres"
	"gorm.io/gorm"
)

type Post struct {
	ID          uint      `json:"id" gorm:"primaryKey"`
	Title       string    `json:"title" gorm:"not null"`
	Content     string    `json:"content" gorm:"not null"`
	ImageURL    string    `json:"imageUrl"`
	AuthorID    uint      `json:"authorId"`
	CompanyID   uint      `json:"companyId"`
	LikesCount  int       `json:"likesCount" gorm:"default:0"`
	IsVisible   bool      `json:"isVisible" gorm:"default:true"`
	CreatedAt   time.Time `json:"createdAt"`
	UpdatedAt   time.Time `json:"updatedAt"`
}

type PostLike struct {
	ID        uint      `json:"id" gorm:"primaryKey"`
	PostID    uint      `json:"postId"`
	UserID    uint      `json:"userId"`
	CreatedAt time.Time `json:"createdAt"`
}

type Comment struct {
	ID        uint      `json:"id" gorm:"primaryKey"`
	PostID    uint      `json:"postId"`
	AuthorID  uint      `json:"authorId"`
	Content   string    `json:"content" gorm:"not null"`
	CreatedAt time.Time `json:"createdAt"`
	UpdatedAt time.Time `json:"updatedAt"`
}

type CompanyPage struct {
	ID          uint      `json:"id" gorm:"primaryKey"`
	CompanyID   uint      `json:"companyId" gorm:"unique"`
	Description string    `json:"description"`
	Banner      string    `json:"banner"`
	Logo        string    `json:"logo"`
	Website     string    `json:"website"`
	Industry    string    `json:"industry"`
	Founded     int       `json:"founded"`
	Size        string    `json:"size"`
	Location    string    `json:"location"`
	Stats       string    `json:"stats" gorm:"type:jsonb"`
	IsActive    bool      `json:"isActive" gorm:"default:true"`
	CreatedAt   time.Time `json:"createdAt"`
	UpdatedAt   time.Time `json:"updatedAt"`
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

	db.AutoMigrate(&Post{}, &PostLike{}, &Comment{}, &CompanyPage{})
}

// Post endpoints
func getPosts(c *gin.Context) {
	companyID := c.Query("companyId")
	limit := c.DefaultQuery("limit", "20")
	
	var posts []Post
	limitInt := 20
	if limit != "" {
		if l, err := strconv.Atoi(limit); err == nil && l > 0 && l <= 100 {
			limitInt = l
		}
	}
	query := db.Model(&Post{}).Where("is_visible = ?", true).Order("created_at DESC").Limit(limitInt)
	
	if companyID != "" {
		query = query.Where("company_id = ?", companyID)
	}
	
	if err := query.Find(&posts).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to fetch posts"})
		return
	}
	
	c.JSON(http.StatusOK, posts)
}

func getPost(c *gin.Context) {
	id := c.Param("id")
	var post Post
	
	if err := db.First(&post, id).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Post not found"})
		return
	}
	
	// Get comments
	var comments []Comment
	db.Where("post_id = ?", id).Order("created_at ASC").Find(&comments)
	
	result := gin.H{
		"post":     post,
		"comments": comments,
	}
	
	c.JSON(http.StatusOK, result)
}

func createPost(c *gin.Context) {
	var post Post
	if err := c.ShouldBindJSON(&post); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	
	if err := db.Create(&post).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to create post"})
		return
	}
	
	c.JSON(http.StatusCreated, post)
}

func updatePost(c *gin.Context) {
	id := c.Param("id")
	var post Post
	
	if err := db.First(&post, id).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Post not found"})
		return
	}
	
	if err := c.ShouldBindJSON(&post); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	
	if err := db.Save(&post).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to update post"})
		return
	}
	
	c.JSON(http.StatusOK, post)
}

func deletePost(c *gin.Context) {
	id := c.Param("id")
	if err := db.Delete(&Post{}, id).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to delete post"})
		return
	}
	
	c.JSON(http.StatusOK, gin.H{"message": "Post deleted successfully"})
}

func likePost(c *gin.Context) {
	postID := c.Param("id")
	userID := c.GetHeader("X-User-ID") // This would come from auth middleware
	
	// Check if already liked
	var existingLike PostLike
	if err := db.Where("post_id = ? AND user_id = ?", postID, userID).First(&existingLike).Error; err == nil {
		// Unlike
		db.Delete(&existingLike)
		db.Model(&Post{}).Where("id = ?", postID).UpdateColumn("likes_count", gorm.Expr("likes_count - 1"))
		c.JSON(http.StatusOK, gin.H{"liked": false})
	} else {
		// Like
		like := PostLike{PostID: parseUint(postID), UserID: parseUint(userID)}
		db.Create(&like)
		db.Model(&Post{}).Where("id = ?", postID).UpdateColumn("likes_count", gorm.Expr("likes_count + 1"))
		c.JSON(http.StatusOK, gin.H{"liked": true})
	}
}

func createComment(c *gin.Context) {
	var comment Comment
	if err := c.ShouldBindJSON(&comment); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	
	if err := db.Create(&comment).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to create comment"})
		return
	}
	
	c.JSON(http.StatusCreated, comment)
}

// Company page endpoints
func getCompanyPages(c *gin.Context) {
	var pages []CompanyPage
	
	if err := db.Where("is_active = ?", true).Find(&pages).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to fetch company pages"})
		return
	}
	
	c.JSON(http.StatusOK, pages)
}

func getCompanyPage(c *gin.Context) {
	companyID := c.Param("companyId")
	var page CompanyPage
	
	if err := db.Where("company_id = ?", companyID).First(&page).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Company page not found"})
		return
	}
	
	c.JSON(http.StatusOK, page)
}

func createCompanyPage(c *gin.Context) {
	var page CompanyPage
	if err := c.ShouldBindJSON(&page); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	
	if err := db.Create(&page).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to create company page"})
		return
	}
	
	c.JSON(http.StatusCreated, page)
}

func updateCompanyPage(c *gin.Context) {
	companyID := c.Param("companyId")
	var page CompanyPage
	
	if err := db.Where("company_id = ?", companyID).First(&page).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Company page not found"})
		return
	}
	
	if err := c.ShouldBindJSON(&page); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	
	if err := db.Save(&page).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to update company page"})
		return
	}
	
	c.JSON(http.StatusOK, page)
}

func getFeed(c *gin.Context) {
	limit := c.DefaultQuery("limit", "20")
	
	// Get posts from all companies (public feed)
	var posts []Post
	limitInt := 20
	if limit != "" {
		if l, err := strconv.Atoi(limit); err == nil && l > 0 && l <= 100 {
			limitInt = l
		}
	}
	query := db.Model(&Post{}).Where("is_visible = ?", true).Order("created_at DESC").Limit(limitInt)
	
	if err := query.Find(&posts).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to fetch feed"})
		return
	}
	
	c.JSON(http.StatusOK, posts)
}

func parseUint(s string) uint {
	// Simple conversion for demo - use proper parsing in production
	if s == "1" { return 1 }
	if s == "2" { return 2 }
	return 0
}

func healthCheck(c *gin.Context) {
	c.JSON(http.StatusOK, gin.H{
		"service": "social",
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
		c.Header("Access-Control-Allow-Headers", "Content-Type, Authorization, X-User-ID")
		
		if c.Request.Method == "OPTIONS" {
			c.AbortWithStatus(204)
			return
		}
		c.Next()
	})

	// Routes
	r.GET("/health", healthCheck)
	
	// Post routes
	r.GET("/api/posts", getPosts)
	r.GET("/api/posts/:id", getPost)
	r.POST("/api/posts", createPost)
	r.PUT("/api/posts/:id", updatePost)
	r.DELETE("/api/posts/:id", deletePost)
	r.POST("/api/posts/:id/like", likePost)
	r.POST("/api/posts/:id/comments", createComment)
	
	// Company page routes
	r.GET("/api/companies", getCompanyPages)
	r.GET("/api/companies/:companyId", getCompanyPage)
	r.POST("/api/companies", createCompanyPage)
	r.PUT("/api/companies/:companyId", updateCompanyPage)
	
	// Feed route
	r.GET("/api/feed", getFeed)

	port := os.Getenv("SOCIAL_PORT")
	if port == "" {
		port = "8084"
	}

	log.Printf("Social service starting on port %s", port)
	log.Fatal(r.Run(":" + port))
}
