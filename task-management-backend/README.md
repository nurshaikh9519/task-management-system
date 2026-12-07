# Task Management System – Backend

## Overview

The Task Management System Backend is a RESTful application developed using Java and Spring Boot. It provides secure APIs for user authentication, task management, user profile management and dashboard operations.

The application follows a layered architecture to maintain separation of concerns, code reusability and maintainability.

## Technology Stack

| Technology | Purpose |
|---|---|
| Java 17 | Programming Language |
| Spring Boot | Backend Application Framework |
| Spring Web | REST API Development |
| Spring Data JPA | Database Operations |
| Hibernate | ORM Framework |
| Spring Security | Authentication and Authorization |
| JWT | Token-Based Authentication |
| BCrypt | Password Encryption |
| PostgreSQL | Relational Database |
| Gradle | Build and Dependency Management |
| JUnit 5 | Unit Testing |
| Mockito | Mocking and Service Layer Testing |
| Swagger / OpenAPI | API Documentation |

## Architecture

The application follows a layered architecture:

```text
Controller Layer
       |
       v
Service Layer
       |
       v
Repository Layer
       |
       v
PostgreSQL Database
```

### Layer Responsibilities

- **Controller Layer:** Handles incoming HTTP requests and returns appropriate responses.
- **Service Layer:** Contains business logic and application processing.
- **Repository Layer:** Handles database operations using Spring Data JPA.
- **Entity Layer:** Defines database entities and relationships.
- **DTO Layer:** Transfers request and response data between application layers.
- **Security Layer:** Handles JWT authentication, authorization and request filtering.
- **Exception Handling:** Provides centralized exception handling and meaningful error responses.

## Key Features

### 1. User Management
- User registration.
- User login.
- Secure password hashing using BCrypt.
- JWT token generation.
- JWT-based authentication and authorization.
- User profile management.

### 2. Task Management
- Create tasks.
- Retrieve task details.
- Update existing tasks.
- Delete tasks.
- Manage tasks associated with authenticated users.

### 3. Dashboard
- Dashboard summary API.
- Task-related summary information.

### 4. Security
- Spring Security integration.
- JWT authentication filter.
- Protected REST endpoints.
- Password encryption.

### 5. Exception Handling and Validation
- Centralized global exception handling.
- Request validation.
- Structured error responses.

### 6. API Documentation
- Swagger / OpenAPI integration.
- API endpoint documentation.
- Interactive API testing.

### 7. Testing
- JUnit-based testing.
- Mockito for mocking dependencies.
- Backend API and service-layer testing.

## Prerequisites

Install the following software before running the application:

| Software | Requirement |
|---|---|
| Java JDK | 17 |
| PostgreSQL | Compatible installed version |
| Gradle | Wrapper included in project |
| IDE | Eclipse / IntelliJ IDEA (optional) |
| Postman | Optional, for API testing |

## Database Configuration

### Step 1: Create PostgreSQL Database

Open PostgreSQL and execute:

```sql
CREATE DATABASE task_management_db;
```

### Step 2: Configure Database Credentials

Configure your database properties in:

`src/main/resources/application.properties`

Example:

```properties
spring.datasource.url=${DB_URL:jdbc:postgresql://localhost:5432/task_management_db}
spring.datasource.username=${DB_USERNAME:postgres}
spring.datasource.password=${DB_PASSWORD}

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
```

Set your database password using the `DB_PASSWORD` environment variable.

**Note:** Adjust these properties according to the actual configuration in your project. Do not commit real passwords or production credentials.

## Running the Application

### Step 1: Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### Step 2: Navigate to Backend

```bash
cd task-management-system/backend
```

### Step 3: Configure Database

- Start PostgreSQL.
- Create the database.
- Configure database credentials.

### Step 4: Run the Application

Windows:

```bash
gradlew.bat bootRun
```

Linux / macOS:

```bash
./gradlew bootRun
```

The backend application will start on:

`http://localhost:8080`

## API Documentation

After starting the application, access Swagger UI using the configured Swagger URL.

Common Springdoc Swagger UI URL:

`http://localhost:8080/swagger-ui/index.html`

## Running Tests

Windows:

```bash
gradlew.bat test
```

Linux / macOS:

```bash
./gradlew test
```

To build the application:

```bash
gradlew.bat build
```

## API Modules

The backend provides APIs for:

- Authentication
- User registration and login
- User profile management
- Task management
- Dashboard summary

Refer to Swagger UI for the available endpoints, HTTP methods, request parameters and response structures.

## Future Enhancements

- Role-based access control.
- Pagination and sorting enhancements.
- Docker containerization.
- Logging and monitoring.
- CI/CD pipeline integration.
- Cloud deployment.

## Developer

Developed as a portfolio project to demonstrate Java backend development, REST API design, Spring Boot, database integration, security implementation and backend testing.