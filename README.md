# E-Commerce Product Management System

A full-stack e-commerce application for managing product inventory with a React frontend and Spring Boot backend.

## 📋 Project Overview

**Inventory Console - Product Management** is a web-based application that allows users to:
- Create, update, search, and delete products
- Manage product inventory in real-time
- Track total products, units in stock, and estimated inventory value
- User-friendly interface for product management

## 🏗️ Architecture

The project follows a **client-server architecture**:

```
┌─────────────────────┐
│   Frontend (React)  │ (Port 5173)
│   - Vite            │
│   - React.js        │
└──────────┬──────────┘
           │ HTTP/REST
┌──────────▼──────────┐
│  Backend (Spring)   │ (Port 8080)
│  - Spring Boot 4.0  │
│  - Spring Security  │
│  - Spring Data JPA  │
└──────────┬──────────┘
           │ JDBC
┌──────────▼──────────┐
│   Database (MySQL)  │
└─────────────────────┘
```

## 🛠️ Tech Stack

### Frontend
- **Framework**: React with Vite
- **Language**: JavaScript (JSX)
- **Styling**: CSS3
- **Build Tool**: Vite 7.3.1
- **Node Package Manager**: npm

### Backend
- **Framework**: Spring Boot 4.0.3
- **Language**: Java 17
- **Security**: Spring Security
- **Database**: MySQL
- **Build Tool**: Maven 3.9.12
- **ORM**: Hibernate/JPA
- **Architecture**: MVC with Service Layer

### Database
- **Type**: MySQL
- **Default Connection**: `jdbc:mysql://localhost:3306/ecommerce`
- **DDL Strategy**: Automatic schema update (`spring.jpa.hibernate.ddl-auto=update`)

## 📦 Prerequisites

Before running the project, ensure you have:

1. **Java Development Kit (JDK) 17** or higher
   - Verify: `java -version`

2. **Apache Maven 3.9.12** or higher
   - Verify: `mvn -version`

3. **Node.js** (14+ recommended) and npm
   - Verify: `node -v` and `npm -v`

4. **MySQL Server**
   - Running on `localhost:3306`
   - Database: `ecommerce` (will be auto-created)
   - Username: `root`
   - Password: `Mahesh@05`

## 🚀 Getting Started

### Step 1: Clone or Navigate to Project

```bash
cd "c:\Users\mahesh\OneDrive\Desktop\HCL training\ecommerce"
```

### Step 2: Install Maven (if not present)

```powershell
# Maven will be auto-installed if missing
```

### Step 3: Build Backend

Navigate to the project root and build the Spring Boot application:

```powershell
cd ecommerce
C:\Users\mahesh\.maven\maven-3.9.12\bin\mvn.cmd clean package -DskipTests
```

This creates `target/ecommerce-0.0.1-SNAPSHOT.jar`

### Step 4: Start Backend Server

```powershell
java -jar ecommerce\target\ecommerce-0.0.1-SNAPSHOT.jar
```

**Expected Output**:
```
Starting EcommerceApplication...
Tomcat started on port 8080
Application started successfully
```

Backend will be available at: `http://localhost:8080`

### Step 5: Install Frontend Dependencies

In a new terminal, navigate to frontend folder:

```powershell
cd ecommerce\frontend
npm.cmd install
```

### Step 6: Start Frontend Development Server

```powershell
npm.cmd run dev
```

**Expected Output**:
```
VITE v7.3.1  ready in 2665 ms
➜  Local:   http://localhost:5173/
```

Frontend will be available at: `http://localhost:5173`

## 📁 Project Structure

```
ecommerce/
├── ecommerce/                                # Backend project
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/app/ecommerce/
│   │   │   │   ├── EcommerceApplication.java    # Main Spring Boot app
│   │   │   │   ├── config/
│   │   │   │   │   └── SecurityConfig.java      # CORS & Security config
│   │   │   │   ├── controller/
│   │   │   │   │   └── ProductsController.java  # REST endpoints
│   │   │   │   ├── service/
│   │   │   │   │   └── ProductsService.java     # Business logic
│   │   │   │   ├── entity/
│   │   │   │   │   └── Products.java            # Database entity
│   │   │   │   └── repository/
│   │   │   │       └── ProductsRepository.java  # Data access layer
│   │   │   └── resources/
│   │   │       └── application.properties       # Configuration
│   │   └── test/                                # Test files
│   ├── pom.xml                                  # Maven dependencies
│   ├── target/                                  # Compiled JAR files
│   └── HELP.md
├── frontend/                                # Frontend project
│   ├── src/
│   │   ├── App.jsx                              # Main component
│   │   ├── App.css                              # Styles
│   │   ├── index.css
│   │   ├── main.jsx
│   │   └── assets/
│   ├── public/
│   ├── package.json                             # npm dependencies
│   ├── vite.config.js                           # Vite configuration
│   └── index.html
├── logs/                                    # Application logs
└── README.md                                # This file
```

## 🔌 API Endpoints

All API endpoints are prefixed with `/api/products`

### Endpoints:

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/products` | Get all products | Not required |
| GET | `/api/products/{id}` | Get product by ID | Not required |
| POST | `/api/products` | Create new product | Not required |
| PUT | `/api/products/{id}` | Update product | Not required |
| DELETE | `/api/products/{id}` | Delete product | Not required |

### Example Request:

```bash
curl -X GET http://localhost:8080/api/products
```

### Example Response:

```json
[
  {
    "id": 1,
    "name": "Wireless Mouse",
    "description": "Ergonomic wireless mouse",
    "price": 99.99,
    "stock": 24
  }
]
```

## 🔐 Security Configuration

The application has been configured with:
- **CORS Enabled** for `http://localhost:5173` and `http://localhost:5174`
- **CSRF Protection** disabled for development
- **Authentication** not required for `/api/products/**` endpoints
- **Custom SecurityConfig** in `config/SecurityConfig.java`

## ⚙️ Configuration

### Backend Configuration (`application.properties`)

```properties
# Database
spring.datasource.url=jdbc:mysql://localhost:3306/ecommerce
spring.datasource.username=root
spring.datasource.password=Mahesh@05

# JPA/Hibernate
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.database-platform=org.hibernate.dialect.MySQLDialect

# Server
server.port=8080
```

## 🐛 Troubleshooting

### Port Already in Use

If you get "port 8080 in use" error:

```powershell
# Find process on port 8080
netstat -ano | findstr :8080

# Kill the process by PID
taskkill /PID <PID> /F
```

### Frontend Can't Connect to Backend

- Ensure backend is running on `http://localhost:8080`
- Check browser console for CORS errors
- Verify SecurityConfig allows CORS from frontend origin
- Clear browser cache and refresh

### MySQL Connection Error

- Verify MySQL is running
- Check credentials in `application.properties`
- Ensure database `ecommerce` exists
- Login manually: `mysql -u root -p`

### Maven Build Fails

```powershell
# Clean and rebuild
cd ecommerce
C:\Users\mahesh\.maven\maven-3.9.12\bin\mvn.cmd clean package -DskipTests
```

## 📝 Features

✅ **Product Management** - CRUD operations for products  
✅ **Real-time Inventory** - Track stock levels  
✅ **Search Functionality** - Find products by name or description  
✅ **Responsive Design** - Works on desktop and tablet  
✅ **REST API** - Clean API endpoints  
✅ **Database Persistence** - Data stored in MySQL  
✅ **CORS Enabled** - Frontend-backend communication  
✅ **Security Configuration** - Configured for development  

## 📊 Database Schema

### Products Table

| Column | Type | Constraints |
|--------|------|-------------|
| id | BIGINT | PRIMARY KEY, AUTO_INCREMENT |
| name | VARCHAR(255) | NOT NULL |
| description | TEXT | |
| price | DECIMAL(10,2) | NOT NULL |
| stock | INT | NOT NULL |

## 🔄 Development Workflow

1. **Start Backend**: `java -jar ecommerce\target\ecommerce-0.0.1-SNAPSHOT.jar`
2. **Start Frontend**: `npm.cmd run dev` (in frontend directory)
3. **Access Application**: Open browser to `http://localhost:5173`
4. **Make Changes**: Frontend auto-reloads with Vite HMR
5. **Build Backend**: Rebuild JAR after code changes

## 📚 Additional Resources

- [Spring Boot Documentation](https://spring.io/projects/spring-boot)
- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [MySQL Documentation](https://dev.mysql.com/doc/)
- [Maven Documentation](https://maven.apache.org/guides/)

## 👤 Author

Mahesh Chouhan - HCL Training Project

## 📝 License

This project is for educational purposes.

---

**Last Updated**: February 24, 2026

For issues or questions, refer to the error logs in the `logs/` directory.
