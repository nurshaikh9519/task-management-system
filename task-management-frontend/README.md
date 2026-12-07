# Task Management System – Frontend

## Overview

The Task Management System Frontend is a web application developed using React. It provides a user-friendly interface to interact with the Task Management System backend APIs.

Users can register, log in, manage their tasks, view dashboard information and manage their profiles through the application.

The frontend communicates with the Spring Boot backend through REST APIs.

## Technology Stack

| Technology | Purpose |
|---|---|
| React | Frontend UI Development |
| JavaScript | Application Logic |
| HTML5 | Page Structure |
| CSS3 | Styling |
| Vite | Development Server and Build Tool |
| Axios / Fetch API | Backend API Communication |
| React Router | Client-Side Routing |

**Note:** The actual dependencies may differ depending on your `package.json`. Keep only the technologies and libraries that your frontend actually uses.

## Key Features

### 1. Authentication
- User registration.
- User login.
- Integration with backend authentication APIs.
- JWT token handling.
- Access to protected application pages.

### 2. Dashboard
- Dashboard interface.
- Task summary information.
- Integration with the backend dashboard API.

### 3. Task Management
- Create new tasks.
- View task details.
- Update existing tasks.
- Delete tasks.
- Display tasks associated with the logged-in user.

### 4. User Profile
- View user profile information.
- Manage profile details.
- Integration with backend user profile APIs.

### 5. API Integration
- Communication with Spring Boot REST APIs.
- Handling API responses.
- Displaying application errors and feedback.

## Prerequisites

Install the following software:

| Software | Requirement |
|---|---|
| Node.js | LTS version compatible with project dependencies |
| npm | Included with Node.js |
| Backend Application | Spring Boot backend |
| Browser | Chrome / Edge / Firefox |
| IDE | VS Code (optional) |

## Project Setup

### Step 1: Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### Step 2: Navigate to Frontend

```bash
cd task-management-system/frontend
```

### Step 3: Install Dependencies

```bash
npm install
```

This installs the dependencies defined in `package.json`.

### Step 4: Configure Backend API URL

Configure the backend API base URL according to the frontend API configuration.

For example, if the frontend uses Vite environment variables:

Create a `.env` file in the frontend directory:

```env
VITE_API_BASE_URL=http://localhost:8080
```

Make sure your API service actually reads this variable. Do not commit `.env` files containing private values.

### Step 5: Start the Frontend

```bash
npm run dev
```

The Vite development server will usually be available at:

`http://localhost:5173`

## Running the Application

Make sure the Spring Boot backend and PostgreSQL database are running before using the frontend.

1. Start PostgreSQL.
2. Start the Spring Boot backend.
3. Start the React frontend.
4. Open `http://localhost:5173` in your browser.
5. Register a new user or log in.
6. Access the dashboard and task management features.

## Production Build

To generate an optimized production build:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

The generated production files will be available in the `dist` directory when using the standard Vite configuration.

## Future Enhancements

- Responsive UI improvements.
- Enhanced form validation.
- Better loading and error states.
- UI and accessibility improvements.
- Deployment to a cloud hosting platform.

## Developer

Developed as the frontend component of the Task Management System portfolio project, integrated with a Java Spring Boot REST API backend.