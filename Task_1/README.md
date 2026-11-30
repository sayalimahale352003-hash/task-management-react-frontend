# Task Management REST API

A CRUD REST API built with Node.js, Express, SQLite, bcryptjs and JWT authentication.

## Features

- User registration
- Password hashing with bcrypt
- User login
- JWT authentication
- Protected task CRUD endpoints
- Input validation
- SQLite database
- Proper HTTP status codes
- User-specific tasks

## Requirements

- Node.js 18+
- npm
- Postman (recommended)

## Installation

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd task-api
npm install
```

Create a `.env` file:

```env
PORT=3000
JWT_SECRET=replace_with_a_long_random_secret
JWT_EXPIRES_IN=1d
```

Start the server:

```bash
npm start
```

For development:

```bash
npm run dev
```

Server:

```text
http://localhost:3000
```

## Authentication

After login, copy the returned JWT token.

For protected requests, use this header:

```text
Authorization: Bearer YOUR_TOKEN
```

## API Endpoints

### 1. Register

```http
POST /api/auth/register
```

Request:

```json
{
  "name": "Sayali",
  "email": "sayali@example.com",
  "password": "Password123"
}
```

Success: `201 Created`

Response:

```json
{
  "message": "User registered successfully",
  "user": {
    "id": 1,
    "name": "Sayali",
    "email": "sayali@example.com"
  }
}
```

### 2. Login

```http
POST /api/auth/login
```

Request:

```json
{
  "email": "sayali@example.com",
  "password": "Password123"
}
```

Success: `200 OK`

Response:

```json
{
  "message": "Login successful",
  "token": "JWT_TOKEN",
  "user": {
    "id": 1,
    "name": "Sayali",
    "email": "sayali@example.com"
  }
}
```

### 3. Create Task

```http
POST /api/tasks
```

Authentication required.

Request:

```json
{
  "title": "Complete REST API",
  "description": "Build and test CRUD API",
  "status": "pending"
}
```

Success: `201 Created`

### 4. Get All Tasks

```http
GET /api/tasks
```

Authentication required.

Success: `200 OK`

### 5. Get One Task

```http
GET /api/tasks/:id
```

Example:

```http
GET /api/tasks/1
```

Authentication required.

Success: `200 OK`

### 6. Update Task

```http
PUT /api/tasks/:id
```

Authentication required.

Request:

```json
{
  "title": "Complete REST API",
  "description": "Test all endpoints in Postman",
  "status": "completed"
}
```

Success: `200 OK`

### 7. Delete Task

```http
DELETE /api/tasks/:id
```

Authentication required.

Success: `200 OK`

Response:

```json
{
  "message": "Task deleted successfully"
}
```

## Task Status

Allowed values:

- `pending`
- `in-progress`
- `completed`

## HTTP Status Codes

| Code | Meaning |
|---|---|
| 200 | Successful request |
| 201 | Resource created |
| 400 | Invalid input |
| 401 | Authentication required/invalid |
| 404 | Resource or route not found |
| 500 | Internal server error |

## Postman Testing Order

1. Register user
2. Login
3. Copy JWT token
4. Create a task using Bearer Token
5. Get all tasks
6. Get task by ID
7. Update task
8. Delete task
9. Test invalid input
10. Test protected route without token

## Security

- Passwords are never stored as plain text.
- Passwords are hashed using bcrypt.
- JWT protects task endpoints.
- `.env` is excluded from Git.
- SQLite database is excluded from Git for this development project.
