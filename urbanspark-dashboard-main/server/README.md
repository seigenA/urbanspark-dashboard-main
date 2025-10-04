# Smart City Catalog - Spring Boot Backend

## 📋 Project Overview

RESTful API backend for a Smart City Knowledge Base Catalog built with Spring Boot, SQLite, and JWT authentication.

## 🛠 Tech Stack

- **Framework**: Spring Boot 3.2.x
- **Database**: SQLite
- **Authentication**: JWT (JSON Web Tokens)
- **ORM**: Spring Data JPA
- **Build Tool**: Gradle
- **Java Version**: 17+

## 🚀 Quick Start

### Prerequisites

- Java 17 or higher
- Gradle 8.x (or use wrapper)

### Setup & Run

```bash
# Clone and navigate to server directory
cd server

# Build the project
./gradlew build

# Run the application
./gradlew bootRun

# Or run the JAR
java -jar build/libs/catalog-api-0.0.1-SNAPSHOT.jar
```

Server runs on: `http://localhost:3000`

### Database Setup

SQLite database file `catalog.db` is created automatically on first run.

## 📡 API Endpoints

### Authentication

#### Register User
```bash
POST /api/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123",
  "name": "John Doe"
}

Response: 201 Created
{
  "id": 1,
  "email": "user@example.com",
  "name": "John Doe",
  "createdAt": "2025-01-15T10:30:00"
}
```

#### Login
```bash
POST /api/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}

Response: 200 OK
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": 1,
    "email": "user@example.com",
    "name": "John Doe"
  }
}
```

#### Get Current User
```bash
GET /api/me
Authorization: Bearer {token}

Response: 200 OK
{
  "id": 1,
  "email": "user@example.com",
  "name": "John Doe",
  "createdAt": "2025-01-15T10:30:00"
}
```

### Items (Catalog)

#### List All Items
```bash
GET /api/items
GET /api/items?search=traffic
GET /api/items?rating=5
GET /api/items?tag=IoT
GET /api/items?category=energy
GET /api/items?rating_gte=4&tag=transport
GET /api/items?page=0&size=10&sort=rating,desc

Response: 200 OK
{
  "content": [...],
  "totalElements": 50,
  "totalPages": 5,
  "number": 0,
  "size": 10
}
```

#### Get Single Item
```bash
GET /api/items/{id}

Response: 200 OK
{
  "id": 1,
  "title": "Smart Traffic Management",
  "category": "traffic",
  "year": 2024,
  "description": "AI-powered traffic optimization system",
  "rating": 5,
  "tags": ["IoT", "AI", "Traffic"],
  "public": true,
  "imageUrl": "/files/image123.jpg",
  "fileUrl": "/files/report123.pdf",
  "author": {
    "id": 1,
    "name": "John Doe"
  },
  "createdAt": "2025-01-15T10:30:00"
}
```

#### Create Item
```bash
POST /api/items
Authorization: Bearer {token}
Content-Type: application/json

{
  "title": "Solar Panel Network",
  "category": "energy",
  "year": 2024,
  "description": "City-wide renewable energy infrastructure",
  "rating": 5,
  "tags": ["Solar", "Renewable", "Energy"],
  "public": true
}

Response: 201 Created
```

#### Update Item
```bash
PUT /api/items/{id}
Authorization: Bearer {token}
Content-Type: application/json

{
  "title": "Updated Title",
  "rating": 4
}

Response: 200 OK
```

#### Delete Item
```bash
DELETE /api/items/{id}
Authorization: Bearer {token}

Response: 204 No Content
```

### Media Upload

#### Upload File
```bash
POST /api/upload
Authorization: Bearer {token}
Content-Type: multipart/form-data

file: [binary data]

Response: 200 OK
{
  "url": "/files/abc123.jpg",
  "filename": "abc123.jpg",
  "size": 245678
}
```

Supported formats: `.jpg`, `.png`, `.pdf` (max 5MB)

#### Access Uploaded Files
```bash
GET /files/{filename}

Response: File content
```

### Chatbot Query

#### AI Query
```bash
POST /api/query
Content-Type: application/json

{
  "query": "What are smart traffic solutions?"
}

Response: 200 OK
{
  "content": "Smart traffic solutions include AI-powered signal optimization...",
  "source": "/api/items/1",
  "meta": {
    "confidence": 0.85,
    "category": "traffic",
    "relatedTags": ["IoT", "AI", "Traffic"]
  }
}
```

### Site Preview

#### Get Website Preview
```bash
GET /api/preview?url=https://example.com

Response: 200 OK
{
  "title": "Example Domain",
  "description": "This domain is for use in illustrative examples...",
  "image": "https://example.com/og-image.jpg",
  "url": "https://example.com"
}
```

## 🗄 Database Schema

### User Table
```sql
id          INTEGER PRIMARY KEY AUTOINCREMENT
email       TEXT UNIQUE NOT NULL
password    TEXT NOT NULL (hashed)
name        TEXT
created_at  DATETIME DEFAULT CURRENT_TIMESTAMP
```

### Item Table
```sql
id          INTEGER PRIMARY KEY AUTOINCREMENT
title       TEXT NOT NULL
category    TEXT NOT NULL
year        INTEGER
description TEXT
rating      INTEGER CHECK(rating >= 1 AND rating <= 5)
tags        TEXT (JSON array as string)
public      BOOLEAN DEFAULT true
image_url   TEXT
file_url    TEXT
author_id   INTEGER REFERENCES User(id)
created_at  DATETIME DEFAULT CURRENT_TIMESTAMP
```

## 🔒 Security

- **JWT Authentication**: Tokens expire in 24 hours
- **Password Hashing**: BCrypt with strength 12
- **CORS**: Configured for `http://localhost:5173`
- **File Upload Validation**: File type and size checks
- **Authorization**: Users can only edit/delete their own items

## 🧪 Test Data (Seed)

Run the seed script to populate test data:

```bash
./gradlew bootRun --args='--seed'
```

Creates:
- 3 test users
- 20+ catalog items across all categories
- Sample media files

## 📦 Project Structure

```
server/
├── src/main/java/com/smartcity/catalog/
│   ├── CatalogApplication.java
│   ├── config/
│   │   ├── CorsConfig.java
│   │   ├── SecurityConfig.java
│   │   └── JwtConfig.java
│   ├── model/
│   │   ├── User.java
│   │   └── Item.java
│   ├── repository/
│   │   ├── UserRepository.java
│   │   └── ItemRepository.java
│   ├── service/
│   │   ├── UserService.java
│   │   ├── ItemService.java
│   │   ├── FileService.java
│   │   ├── QueryService.java
│   │   └── PreviewService.java
│   ├── controller/
│   │   ├── AuthController.java
│   │   ├── ItemController.java
│   │   ├── FileController.java
│   │   ├── QueryController.java
│   │   └── PreviewController.java
│   ├── dto/
│   │   ├── LoginRequest.java
│   │   ├── RegisterRequest.java
│   │   └── ItemRequest.java
│   └── security/
│       ├── JwtUtil.java
│       └── JwtAuthenticationFilter.java
├── src/main/resources/
│   └── application.properties
├── build.gradle
└── README.md
```

## 🌐 Environment Variables

No `.env` file needed. Configuration in `application.properties`:

```properties
server.port=3000
spring.datasource.url=jdbc:sqlite:catalog.db
jwt.secret=your-secret-key-change-in-production
jwt.expiration=86400000
file.upload.dir=./uploads
file.upload.max-size=5242880
```

## 🔮 Future Enhancements

- [ ] Integration with xAI Grok API for advanced chatbot responses
- [ ] PostgreSQL/MongoDB support
- [ ] Redis caching for frequently accessed items
- [ ] Elasticsearch for advanced full-text search
- [ ] Rate limiting for API endpoints
- [ ] Swagger/OpenAPI documentation
- [ ] Docker containerization
- [ ] CI/CD pipeline

## 📝 Categories

- `traffic` - Traffic management systems
- `energy` - Energy and utilities
- `iot` - IoT sensors and devices
- `ecology` - Environmental monitoring
- `transport` - Public transportation
- `safety` - Public safety systems
- `health` - Healthcare services
- `education` - Educational resources
- `housing` - Smart housing
- `future` - Future technologies

## 🤝 Contributing

This is a reference implementation for educational purposes.

## 📄 License

MIT License
