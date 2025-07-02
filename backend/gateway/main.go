package main

import (
	"bytes"
	"encoding/json"
	"io"
	"log"
	"net/http"
	"os"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/joho/godotenv"
)

type Gateway struct {
	services map[string]string
}

type RequestLog struct {
	Method     string    `json:"method"`
	Path       string    `json:"path"`
	Service    string    `json:"service"`
	StatusCode int       `json:"status_code"`
	Duration   string    `json:"duration"`
	Timestamp  time.Time `json:"timestamp"`
}

func NewGateway() *Gateway {
	return &Gateway{
		services: map[string]string{
			"auth":      os.Getenv("AUTH_SERVICE_URL"),
			"users":     os.Getenv("USER_SERVICE_URL"),
			"products":  os.Getenv("PRODUCT_SERVICE_URL"),
			"warehouse": os.Getenv("WAREHOUSE_SERVICE_URL"),
			"social":    os.Getenv("SOCIAL_SERVICE_URL"),
			"hr":        os.Getenv("HR_SERVICE_URL"),
			"finance":   os.Getenv("FINANCE_SERVICE_URL"),
			"jobs":      os.Getenv("JOBS_SERVICE_URL"),
		},
	}
}

func (g *Gateway) ProxyRequest(c *gin.Context) {
	start := time.Now()
	
	// Determine service based on path
	serviceName := g.getServiceFromPath(c.Request.URL.Path)
	if serviceName == "" {
		c.JSON(http.StatusNotFound, gin.H{"error": "Service not found"})
		return
	}

	serviceURL := g.services[serviceName]
	if serviceURL == "" {
		c.JSON(http.StatusServiceUnavailable, gin.H{"error": "Service unavailable"})
		return
	}

	// Read request body
	var bodyBytes []byte
	if c.Request.Body != nil {
		bodyBytes, _ = io.ReadAll(c.Request.Body)
		c.Request.Body = io.NopCloser(bytes.NewBuffer(bodyBytes))
	}

	// Create new request
	targetURL := serviceURL + c.Request.URL.Path
	req, err := http.NewRequest(c.Request.Method, targetURL, bytes.NewReader(bodyBytes))
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to create request"})
		return
	}

	// Copy headers
	for key, values := range c.Request.Header {
		for _, value := range values {
			req.Header.Add(key, value)
		}
	}

	// Make request
	client := &http.Client{Timeout: 30 * time.Second}
	resp, err := client.Do(req)
	if err != nil {
		c.JSON(http.StatusBadGateway, gin.H{"error": "Service request failed"})
		return
	}
	defer resp.Body.Close()

	// Read response
	respBody, err := io.ReadAll(resp.Body)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to read response"})
		return
	}

	// Copy response headers
	for key, values := range resp.Header {
		for _, value := range values {
			c.Header(key, value)
		}
	}

	// Log request
	duration := time.Since(start)
	logEntry := RequestLog{
		Method:     c.Request.Method,
		Path:       c.Request.URL.Path,
		Service:    serviceName,
		StatusCode: resp.StatusCode,
		Duration:   duration.String(),
		Timestamp:  time.Now(),
	}
	
	logJSON, _ := json.Marshal(logEntry)
	log.Printf("Gateway Request: %s", logJSON)

	c.Data(resp.StatusCode, resp.Header.Get("Content-Type"), respBody)
}

func (g *Gateway) getServiceFromPath(path string) string {
	parts := strings.Split(strings.Trim(path, "/"), "/")
	if len(parts) < 2 {
		return ""
	}

	switch parts[1] {
	case "auth", "login", "register":
		return "auth"
	case "users", "employees", "departments", "ratings":
		return "users"
	case "products", "inventory":
		return "products"
	case "warehouse", "stores":
		return "warehouse"
	case "posts", "social", "feed":
		return "social"
	case "contacts", "organigram":
		return "hr"
	case "salaries", "payroll":
		return "finance"
	case "jobs", "applications":
		return "jobs"
	default:
		return ""
	}
}

func (g *Gateway) HealthCheck(c *gin.Context) {
	status := gin.H{
		"gateway": "healthy",
		"timestamp": time.Now(),
		"services": make(map[string]string),
	}

	// Check service health
	for name, url := range g.services {
		if url == "" {
			status["services"].(map[string]string)[name] = "not configured"
			continue
		}
		
		client := &http.Client{Timeout: 5 * time.Second}
		resp, err := client.Get(url + "/health")
		if err != nil || resp.StatusCode != 200 {
			status["services"].(map[string]string)[name] = "unhealthy"
		} else {
			status["services"].(map[string]string)[name] = "healthy"
		}
		if resp != nil {
			resp.Body.Close()
		}
	}

	c.JSON(http.StatusOK, status)
}

func CORSMiddleware() gin.HandlerFunc {
	return func(c *gin.Context) {
		c.Header("Access-Control-Allow-Origin", "*")
		c.Header("Access-Control-Allow-Credentials", "true")
		c.Header("Access-Control-Allow-Headers", "Content-Type, Content-Length, Accept-Encoding, X-CSRF-Token, Authorization, accept, origin, Cache-Control, X-Requested-With")
		c.Header("Access-Control-Allow-Methods", "POST, OPTIONS, GET, PUT, DELETE, PATCH")

		if c.Request.Method == "OPTIONS" {
			c.AbortWithStatus(204)
			return
		}

		c.Next()
	}
}

func main() {
	// Load environment variables
	godotenv.Load()

	gateway := NewGateway()
	
	r := gin.Default()
	r.Use(CORSMiddleware())
	
	// Health check endpoint
	r.GET("/health", gateway.HealthCheck)
	
	// Proxy all other requests
	r.Any("/api/*path", gateway.ProxyRequest)
	
	port := os.Getenv("GATEWAY_PORT")
	if port == "" {
		port = "8080"
	}
	
	log.Printf("Gateway starting on port %s", port)
	log.Fatal(r.Run(":" + port))
}
