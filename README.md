# Task Management System

A full-stack Task Management application developed using **Java, Spring Boot, React, and PostgreSQL**.

The application provides secure user authentication, task management, dashboard summaries, and user profile management.

The complete application is containerized using **Docker and Docker Compose**, allowing developers to run the frontend, backend, and database with a single command.

---

## 1. Project Overview

The Task Management System allows users to:

- Register and log in securely.
- Authenticate using JWT.
- Create, view, update, and delete tasks.
- Manage task information and status.
- View dashboard summaries.
- Manage user profile information.
- Access REST APIs through Swagger UI.

## 2. Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React, JavaScript, Vite, Axios |
| Backend | Java 17, Spring Boot |
| ORM | Spring Data JPA, Hibernate |
| Security | Spring Security, JWT, BCrypt |
| Database | PostgreSQL 17 |
| API Documentation | Swagger / OpenAPI |
| Testing | JUnit, Mockito |
| Build Tool | Gradle |
| Containerization | Docker, Docker Compose |

## 3. Application Architecture

The application consists of three independent services:

1. **Frontend:** React application running on port 5173.
2. **Backend:** Spring Boot REST API running on port 8080.
3. **Database:** PostgreSQL running on port 5432 inside the Docker network.

Docker Compose manages all three services and creates a shared network for communication.

### Application Flow

```text
              USER / BROWSER
                    |
                    |
             React Frontend
              Port: 5173
                    |
                    | HTTP REST APIs
                    |
             Spring Boot Backend
                 Port: 8080
                    |
                    | JDBC / JPA
                    |
              PostgreSQL
                 Port: 5432
                    |
               Database
          task_management_db
```

## 4. Prerequisites

Before running the application, install:

- Git
- Docker Desktop

Make sure Docker Desktop is running before executing Docker commands.

**Note:** You do not need to install Java, Gradle, Node.js, or PostgreSQL separately. Docker handles the required runtime environments.

## 5. Clone the Repository

Open PowerShell or a terminal and execute:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Navigate to the project directory:

```bash
cd task-management-system
```

Replace `YOUR_GITHUB_REPOSITORY_URL` with the actual GitHub repository URL.

## 6. Configure Environment Variables

The project uses environment variables to manage sensitive configuration.

Create your local `.env` file by copying the example file.

### Windows PowerShell

```powershell
Copy-Item .env.example .env
```

### Linux / macOS

```bash
cp .env.example .env
```

Open `.env` and configure the following values:

```properties
DB_PASSWORD=your_database_password
JWT_SECRET=your_valid_base64_encoded_secret
```

Generate a secure JWT secret using PowerShell:

```powershell
$bytes = New-Object byte[] 32
[Security.Cryptography.RandomNumberGenerator]::Fill($bytes)
[Convert]::ToBase64String($bytes)
```

Copy the generated value into `JWT_SECRET`.

**Important:**
- Do not commit your actual `.env` file to GitHub.
- Use your own database password and JWT secret.
- Do not share production credentials.

## 7. Build and Run Using Docker Compose

Make sure you are inside the root project directory.

Execute:

```bash
docker compose up --build -d
```

This command automatically:

1. Pulls the PostgreSQL Docker image.
2. Builds the Spring Boot backend Docker image.
3. Builds the React frontend Docker image.
4. Creates the Docker network.
5. Creates persistent database storage.
6. Starts all three application containers.

The first build may take a few minutes depending on your internet connection.

## 8. Verify Running Containers

After starting the application, execute:

```bash
docker compose ps
```

You should see the following services:

| Service | Container | Port |
|---|---|---|
| Frontend | task-management-frontend | 5173 |
| Backend | task-management-backend | 8080 |
| Database | task-management-db | 5432 |

The database should show a healthy status.

## 9. Access the Application

Once all services are running, access the following URLs:

| Application | URL |
|---|---|
| Frontend | http://localhost:5173 |
| Backend | http://localhost:8080 |
| Swagger UI | http://localhost:8080/swagger-ui/index.html |

Register a new user and log in to explore the application.

## 10. Docker Commands

Useful commands for managing the application:

### Start all services

```bash
docker compose up -d
```

### Rebuild and start services

```bash
docker compose up --build -d
```

### Check container status

```bash
docker compose ps
```

### View application logs

```bash
docker compose logs -f
```

### View backend logs

```bash
docker compose logs -f backend
```

### View database logs

```bash
docker compose logs -f db
```

### Restart backend

```bash
docker compose restart backend
```

### Stop and remove containers

```bash
docker compose down
```

**Note:** Running `docker compose down` does not delete the named PostgreSQL volume. Your database records will be preserved.

To remove containers and database volume:

```bash
docker compose down -v
```

**Warning:** The `-v` option permanently removes the Docker-managed database volume and its stored data.

## 11. Database Configuration

The application uses PostgreSQL as its relational database.

| Configuration | Value |
|---|---|
| Database | task_management_db |
| Username | postgres |
| Database Port | 5432 |
| Docker Service | db |
| Storage | Docker Named Volume |

The backend connects to PostgreSQL using the Docker service name:

```text
jdbc:postgresql://db:5432/task_management_db
```

Docker Compose provides internal DNS resolution, allowing the backend to communicate with the database using the service name `db`.

A named Docker volume is configured to preserve database data even when containers are stopped or recreated.

## 12. Security

The application implements:

- JWT-based authentication.
- Spring Security configuration.
- BCrypt password hashing.
- Protected REST API endpoints.
- Environment-based secret configuration.

## 13. API Documentation

Swagger UI provides interactive API documentation.

After starting the application, open:

http://localhost:8080/swagger-ui/index.html

You can explore and test the available REST APIs through Swagger UI.

## 14. Project Structure

```text
task-management-system/
│
├── backend/
│   ├── src/
│   ├── build.gradle
│   ├── settings.gradle
│   └── Dockerfile
│
├── frontend/
│   ├── src/
│   ├── package.json
│   └── Dockerfile
│
├── docker-compose.yml
├── .env.example
├── .gitignore
└── README.md
```

---

## 15. Quick Start

For developers who already have Docker Desktop installed:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL

cd task-management-system
```

Configure the `.env` file using `.env.example`, then execute:

```bash
docker compose up --build -d
```

Open the application:

http://localhost:5173

---

**Developed using Java, Spring Boot, React, PostgreSQL, and Docker.**
