# Task Management System

A full-stack task management app I built using Node.js, Express, PostgreSQL, and React. It has user authentication with JWT, role-based access (USER and ADMIN roles), and full CRUD for tasks.

Built this as part of my internship assignment.

## What it does

- Users can register/login and manage their own tasks
- Admins can see all users, all tasks, and view stats
- Tasks have statuses - TODO, IN_PROGRESS, COMPLETED
- Search and filter tasks
- API docs with Swagger

## Tech used

**Backend:** Node.js, Express, PostgreSQL, Prisma ORM, JWT, bcryptjs

**Frontend:** React (Vite), React Router, Axios, Context API

## How to run

### Prerequisites

- Node.js v18+
- PostgreSQL

### Backend setup

```bash
cd backend
npm install
```

Create a `.env` file (check `.env.example` for reference):

```
PORT=5000
DATABASE_URL="postgresql://postgres:yourpassword@localhost:5432/taskmanager?schema=public"
JWT_SECRET="some-secret-key"
JWT_EXPIRES_IN="7d"
CORS_ORIGIN="http://localhost:5173"
```

Then run migrations and seed:

```bash
npx prisma migrate dev --name init
npx prisma db seed
npm run dev
```

### Frontend setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on `http://localhost:5173` and backend on `http://localhost:5000`.

## Test accounts (from seed data)

| Email | Password | Role |
|-------|----------|------|
| admin@example.com | admin123 | ADMIN |
| rahul@example.com | password123 | USER |
| priya@example.com | password123 | USER |
| amit@example.com | password123 | USER |

## API endpoints

**Auth**
- `POST /api/v1/auth/register` - register new user
- `POST /api/v1/auth/login` - login

**Tasks** (need auth token)
- `POST /api/v1/tasks` - create task
- `GET /api/v1/tasks` - get your tasks (supports `?search=`, `?status=`, `?page=`, `?limit=`)
- `GET /api/v1/tasks/:id` - get single task
- `PUT /api/v1/tasks/:id` - update task
- `DELETE /api/v1/tasks/:id` - delete task

**Admin** (admin only)
- `GET /api/v1/admin/users` - all users
- `GET /api/v1/admin/tasks` - all tasks
- `GET /api/v1/admin/stats` - dashboard stats

Swagger docs available at `http://localhost:5000/api-docs`

## Project structure

```
backend/
  src/
    controllers/    # route handlers
    middleware/      # auth, error handling
    routes/          # API routes
    validators/      # input validation
    config/          # db, env, swagger config
    utils/           # response helper
  prisma/            # schema and migrations

frontend/
  src/
    pages/           # Login, Register, Dashboard, Tasks, Admin
    components/      # Sidebar, Navbar, TaskModal, StatsCard
    context/         # AuthContext
    services/        # axios instance
    routes/          # protected route wrappers
    layouts/         # dashboard layout
```

## Docker (optional)

If you have Docker:

```bash
docker-compose up --build
```

## Env variables

| Variable | What it's for |
|----------|--------------|
| PORT | backend port (default 5000) |
| DATABASE_URL | postgres connection string |
| JWT_SECRET | secret for signing tokens |
| JWT_EXPIRES_IN | token expiry (default 7d) |
| CORS_ORIGIN | frontend URL for CORS |
