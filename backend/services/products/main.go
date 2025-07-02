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
}

type Store struct {
	ID          uint      `json:"id" gorm:"primaryKey"`
	Name        string    `json:"name" gorm:"not null"`
	Description string    `json:"description"`
	Location    string    `json:"location"`
	ManagerID   uint      `json:"managerId"`
	CompanyID   uint      `json:"companyId"`
	IsActive    bool      `json:"isActive" gorm:"default:true"`
	CreatedAt   time.Time `json:"createdAt"`
	UpdatedAt   time.Time `json:"updatedAt"`
}

type StoreProduct struct {
	ID        uint    `json:"id" gorm:"primaryKey"`
	StoreID   uint    `json:"storeId"`
	ProductID uint    `json:"productId"`
	Quantity  int     `json:"quantity"`
	Price     float64 `json:"price"`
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

	db.AutoMigrate(&Product{}, &Store{}, &StoreProduct{})
}

// Product endpoints
func getProducts(c *gin.Context) {
	companyID := c.Query("companyId")
	category := c.Query("category")
	var products []Product
	
	query := db.Model(&Product{})
	if companyID != "" {
		query = query.Where("company_id = ?", companyID)
	}
	if category != "" {
		query = query.Where("category = ?", category)
	}
	
	if err := query.Find(&products).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to fetch products"})
		return
	}
	
	c.JSON(http.StatusOK, products)
}

func getProduct(c *gin.Context) {
	id := c.Param("id")
	var product Product
	
	if err := db.First(&product, id).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Product not found"})
		return
	}
	
	c.JSON(http.StatusOK, product)
}

func createProduct(c *gin.Context) {
	var product Product
	if err := c.ShouldBindJSON(&product); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	
	if err := db.Create(&product).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to create product"})
		return
	}
	
	c.JSON(http.StatusCreated, product)
}

func updateProduct(c *gin.Context) {
	id := c.Param("id")
	var product Product
	
	if err := db.First(&product, id).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Product not found"})
		return
	}
	
	if err := c.ShouldBindJSON(&product); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	
	if err := db.Save(&product).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to update product"})
		return
	}
	
	c.JSON(http.StatusOK, product)
}

func deleteProduct(c *gin.Context) {
	id := c.Param("id")
	if err := db.Delete(&Product{}, id).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to delete product"})
		return
	}
	
	c.JSON(http.StatusOK, gin.H{"message": "Product deleted successfully"})
}

// Store endpoints
func getStores(c *gin.Context) {
	companyID := c.Query("companyId")
	var stores []Store
	
	query := db.Model(&Store{})
	if companyID != "" {
		query = query.Where("company_id = ?", companyID)
	}
	
	if err := query.Find(&stores).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to fetch stores"})
		return
	}
	
	c.JSON(http.StatusOK, stores)
}

func createStore(c *gin.Context) {
	var store Store
	if err := c.ShouldBindJSON(&store); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	
	if err := db.Create(&store).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to create store"})
		return
	}
	
	c.JSON(http.StatusCreated, store)
}

func updateStore(c *gin.Context) {
	id := c.Param("id")
	var store Store
	
	if err := db.First(&store, id).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Store not found"})
		return
	}
	
	if err := c.ShouldBindJSON(&store); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	
	if err := db.Save(&store).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to update store"})
		return
	}
	
	c.JSON(http.StatusOK, store)
}

func deleteStore(c *gin.Context) {
	id := c.Param("id")
	if err := db.Delete(&Store{}, id).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to delete store"})
		return
	}
	
	c.JSON(http.StatusOK, gin.H{"message": "Store deleted successfully"})
}

// Inventory endpoints
func getInventory(c *gin.Context) {
	companyID := c.Query("companyId")
	lowStock := c.Query("lowStock")
	
	type InventoryItem struct {
		Product
		TotalQuantity int `json:"totalQuantity"`
		StoreCount    int `json:"storeCount"`
	}
	
	var items []InventoryItem
	
	query := `
		SELECT p.*, 
			   COALESCE(SUM(sp.quantity), 0) as total_quantity,
			   COUNT(DISTINCT sp.store_id) as store_count
		FROM products p
		LEFT JOIN store_products sp ON p.id = sp.product_id
		WHERE p.company_id = ?
		GROUP BY p.id
	`
	
	if lowStock == "true" {
		query += " HAVING total_quantity < 10"
	}
	
	if err := db.Raw(query, companyID).Scan(&items).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to fetch inventory"})
		return
	}
	
	c.JSON(http.StatusOK, items)
}

func updateInventory(c *gin.Context) {
	var req struct {
		ProductID uint `json:"productId" binding:"required"`
		StoreID   uint `json:"storeId" binding:"required"`
		Quantity  int  `json:"quantity" binding:"required"`
		Price     float64 `json:"price"`
	}
	
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	
	var storeProduct StoreProduct
	result := db.Where("store_id = ? AND product_id = ?", req.StoreID, req.ProductID).First(&storeProduct)
	
	if result.Error != nil {
		// Create new store product
		storeProduct = StoreProduct{
			StoreID:   req.StoreID,
			ProductID: req.ProductID,
			Quantity:  req.Quantity,
			Price:     req.Price,
		}
		if err := db.Create(&storeProduct).Error; err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to create inventory item"})
			return
		}
	} else {
		// Update existing
		storeProduct.Quantity = req.Quantity
		if req.Price > 0 {
			storeProduct.Price = req.Price
		}
		if err := db.Save(&storeProduct).Error; err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to update inventory item"})
			return
		}
	}
	
	c.JSON(http.StatusOK, storeProduct)
}

func healthCheck(c *gin.Context) {
	c.JSON(http.StatusOK, gin.H{
		"service": "products",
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
	
	// Product routes
	r.GET("/api/products", getProducts)
	r.GET("/api/products/:id", getProduct)
	r.POST("/api/products", createProduct)
	r.PUT("/api/products/:id", updateProduct)
	r.DELETE("/api/products/:id", deleteProduct)
	
	// Store routes
	r.GET("/api/stores", getStores)
	r.POST("/api/stores", createStore)
	r.PUT("/api/stores/:id", updateStore)
	r.DELETE("/api/stores/:id", deleteStore)
	
	// Inventory routes
	r.GET("/api/inventory", getInventory)
	r.PUT("/api/inventory", updateInventory)

	port := os.Getenv("PRODUCT_PORT")
	if port == "" {
		port = "8083"
	}

	log.Printf("Product service starting on port %s", port)
	log.Fatal(r.Run(":" + port))
}
