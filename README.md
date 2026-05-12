# Complaint Management System

A simple Spring Boot project for raising and managing complaints in a college or government-style help desk.

Users can register, login, submit complaints, and check complaint status. Admin-style actions are also available, like assigning a complaint to a department and updating its status.

## Features

- User registration
- User login with encrypted password
- JWT token generation on login
- Create a complaint
- View all complaints
- View complaint by ID
- Update complaint status
- Assign complaint to a department
- Filter complaints by status, category, and department

## Tech Stack

- Java
- Spring Boot
- Spring Web
- Spring Data JPA
- Spring Security
- MySQL
- Maven

## Screenshots

### Dashboard and Status Filter

![Dashboard and status filter](docs/images/dashboard-status-filter.png)

### Complaint Category Filter

![Complaint category filter](docs/images/complaints-category-filter.png)

### New Complaint Form

![New complaint form](docs/images/new-complaint-form.png)

## Project Structure

```text
src/main/java/com/project/complaint_management_system
  config
  controller
  dto
  entity
  enums
  repository
  service

src/main/resources/static
  index.html
  style.css
  script.js
```

## Database Setup

Create a MySQL database:

```sql
CREATE DATABASE complaint_system;
```

Update database details in `src/main/resources/application.properties`.

You can set the password directly for local testing:

```properties
spring.datasource.username=root
spring.datasource.password=your_mysql_password
```

Or use environment variables:

```properties
DB_USERNAME=root
DB_PASSWORD=your_mysql_password
JWT_SECRET=your_secret_key
```

## Run the Project

From the project folder, run:

```bash
./mvnw spring-boot:run
```

On Windows:

```bash
mvnw.cmd spring-boot:run
```

Open the frontend:

```text
http://localhost:8080
```

## Main API Endpoints

### Auth

```text
POST /api/auth/register
POST /api/auth/login
```

### Complaints

```text
POST /api/complaints
GET /api/complaints
GET /api/complaints/{id}
PATCH /api/complaints/{id}/status?status=IN_PROGRESS
PATCH /api/complaints/{id}/assign
```

### Filters

```text
GET /api/complaints/filter/status?status=PENDING
GET /api/complaints/filter/category?category=WATER
GET /api/complaints/filter/department?department=WATER_DEPARTMENT
```

## Simple Explanation

This project is a complaint tracking system. A user can register, login, and submit a complaint with category and location. The complaint starts as pending. It can be assigned to a department and its status can be updated to in progress, resolved, or rejected.

The backend is built with Spring Boot and MySQL. The frontend is a simple static page served from Spring Boot.
