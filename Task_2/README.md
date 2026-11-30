# Task Management React Frontend

React frontend for the Task Management REST API.

## Tech Stack

- React
- Vite
- React Router
- Fetch API
- Context API
- CSS

## Features

- Login and registration
- JWT token authentication
- Protected routes
- Task list from the real REST API
- Task details
- Create task
- Edit task
- Delete task
- Client-side validation
- Loading states
- Visible error handling
- Responsive mobile and desktop layout

## Backend

This frontend expects the Node/Express API to run at:

http://localhost:5000

The API base URL is configured in `.env`:

VITE_API_URL=http://localhost:5000/api

## Run

Install dependencies:

```bash
npm install
```

Start the frontend:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

## Routes

- `/login`
- `/register`
- `/tasks`
- `/tasks/:id`
- `/tasks/new`
- `/tasks/edit/:id`

## API endpoints expected

- POST `/api/auth/register`
- POST `/api/auth/login`
- GET `/api/tasks`
- GET `/api/tasks/:id`
- POST `/api/tasks`
- PUT `/api/tasks/:id`
- DELETE `/api/tasks/:id`

The frontend uses the JWT returned by login and sends it as:

`Authorization: Bearer <token>`
