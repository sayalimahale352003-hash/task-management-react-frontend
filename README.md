# Task Management React Frontend

A responsive React frontend for the Task Management REST API built with React and Vite.

## Project Overview

This project provides a user-friendly frontend for managing tasks through a REST API. Users can register, log in, create tasks, view task details, update tasks, and delete tasks.

The frontend communicates with the Task Management REST API and uses real API data instead of hardcoded mock data.

## Technologies Used

- React
- Vite
- React Router
- JavaScript
- HTML5
- CSS3
- REST API
- Fetch API

## Features

- User Registration
- User Login
- JWT Authentication
- Task List
- Task Details
- Create Task
- Edit Task
- Delete Task
- Task Status Management
  - Pending
  - In Progress
  - Completed
- Client-side Form Validation
- Loading States
- Error Handling
- Responsive Design
- Mobile and Desktop Support

## Screenshots

### Login Page
![Login Page](login.png)

### Register Page
![Register Page](Register.png)

### Task Management Page
![Task Management Page](Task.png)

## API Configuration

The frontend connects to the Task Management REST API running on the local backend server.

Create a `.env` file in the project root:

```env
VITE_API_URL=http://localhost:5000/api
```

The `.env` file should not be committed to GitHub.

## Backend API

This frontend uses the REST API developed in Task 2.

Backend:

```text
http://localhost:5000
```

Frontend:

```text
http://localhost:5173
```

## Installation

Clone the repository:

```bash
git clone https://github.com/sayalimahale352003-hash/task-management-react-frontend.git
```

Move into the project folder:

```bash
cd task-management-react-frontend
```

Install dependencies:

```bash
npm install
```

## Run the Application

Start the React development server:

```bash
npm run dev
```

Open the application in your browser:

```text
http://localhost:5173
```

Make sure the Task Management REST API is also running on:

```text
http://localhost:5000
```

## Build for Production

To create a production build:

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

## Application Routes

| Route | Description |
|---|---|
| `/login` | User login |
| `/register` | New user registration |
| `/tasks` | View all tasks |
| `/tasks/:id` | View task details |
| `/tasks/new` | Create a new task |
| `/tasks/:id/edit` | Edit an existing task |

## Validation and Error Handling

The application includes:

- Required field validation
- Form validation before API submission
- Loading indicators while API requests are processing
- Visible error messages when API requests fail
- Authentication handling for protected routes
- User-friendly messages for failed operations

## Responsive Design

The interface is designed to work on:

- Mobile devices
- Tablets
- Desktop computers

## Task Requirements Completed

- [x] React frontend
- [x] React Router
- [x] Three or more distinct routes
- [x] Real REST API data
- [x] No hardcoded mock task arrays
- [x] Loading states
- [x] Error states
- [x] Client-side validation
- [x] State management using React
- [x] Responsive layout
- [x] Create task
- [x] Edit task
- [x] Delete task
- [x] Task details

## Repository

https://github.com/sayalimahale352003-hash/task-management-react-frontend
