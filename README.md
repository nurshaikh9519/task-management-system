# Task Management System

A full-stack Task Management application developed using Java, Spring Boot, React, PostgreSQL and JWT-based authentication.

## Technology Stack

### Backend
- Java 17
- Spring Boot
- Spring Data JPA / Hibernate
- Spring Security
- JWT Authentication
- PostgreSQL
- Gradle
- JUnit and Mockito
- Swagger / OpenAPI

### Frontend
- React
- JavaScript
- HTML and CSS
- Vite (if applicable)

## Features

- User registration and login
- JWT-based authentication and authorization
- Secure password hashing
- Task creation, updating, retrieval and deletion
- User profile management
- Dashboard summary
- REST API integration
- Global exception handling
- Input validation
- API documentation using Swagger
- Backend unit and integration testing

## Project Structure

- `backend/` – Spring Boot REST API application
- `frontend/` – React frontend application

## Prerequisites

- Java JDK 17
- PostgreSQL
- Node.js and npm
- Git (optional)

## Running the Application

### 1. Configure PostgreSQL

Create a database and configure the database connection in the backend application.

### 2. Start Backend

Navigate to the backend folder and run:

```bash
gradlew.bat bootRun
```

On macOS/Linux:

```bash
./gradlew bootRun
```

### 3. Start Frontend

Navigate to the frontend folder and run:

```bash
npm install
npm run dev
```

### 4. Access the Application

- Frontend: http://localhost:5173
- Backend: http://localhost:8080
- Swagger UI: Check the backend Swagger configuration and open its configured URL.

## Testing

Run backend tests using:

```bash
gradlew.bat test
```

## Detailed Documentation

- Backend setup: `test-management-backend/README.md`
- Frontend setup: `test-management-frontend/README.md`

## Developer

Developed as a full-stack learning and portfolio project, with a focus on Java backend development, REST APIs, authentication, database integration and testing.
