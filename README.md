# Task Management System

A full-stack task management application built with **Node.js**, **Express**, **PostgreSQL**, **Prisma**, and **React**. Features JWT authentication, role-based access control (RBAC), and a clean admin dashboard.

## Tech Stack

### Backend
- Node.js + Express.js
- PostgreSQL + Prisma ORM
- JWT Authentication (jsonwebtoken + bcryptjs)
- Input Validation (express-validator)
- API Docs (Swagger/OpenAPI)
- Security (Helmet, CORS)

### Frontend
- React.js (Vite)
- React Router
- Axios
- Context API

---

## Features

- **Authentication**: Register, Login, Logout with JWT
- **Role-Based Access**: USER and ADMIN roles
- **Task CRUD**: Create, Read, Update, Delete tasks
- **Search & Filter**: Search tasks by title, filter by status
- **Pagination**: Paginated task lists
- **Admin Dashboard**: View all users, all tasks, statistics
- **Swagger Docs**: Interactive API documentation at `/api-docs`
- **Responsive UI**: Works on desktop and mobile

---

## Project Structure

```
TaskManagementSystem/
├── backend/
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── seed.js
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── routes/
│   │   ├── utils/
│   │   ├── validators/
│   │   └── app.js
│   ├── .env.example
│   ├── Dockerfile
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── Dockerfile
│   └── package.json
├── docker-compose.yml
└── README.md
```

---

## Setup Instructions

### Prerequisites

- Node.js (v18+)
- PostgreSQL (v14+)
- npm

### 1. Clone the repository

```bash
git clone <repo-url>
cd TaskManagementSystem
```

### 2. Setup Backend

```bash
cd backend
npm install
```

### 3. Configure Environment Variables

Copy the example env file and update values:

```bash
cp .env.example .env
```

Edit `.env`:

```env
PORT=5000
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/taskmanager?schema=public"
JWT_SECRET="your-secret-key-change-this"
JWT_EXPIRES_IN="7d"
CORS_ORIGIN="http://localhost:5173"
```

### 4. Setup Database

Make sure PostgreSQL is running, then:

```bash
# Create database (if not exists)
# psql -U postgres -c "CREATE DATABASE taskmanager;"

# Run Prisma migrations
npx prisma migrate dev --name init

# Seed the database
npx prisma db seed
```

### 5. Start Backend

```bash
npm run dev
```

Backend runs at: `http://localhost:5000`

### 6. Setup Frontend

```bash
cd ../frontend
npm install
npm run dev
```

Frontend runs at: `http://localhost:5173`

---

## Docker Setup (Alternative)

If you have Docker and Docker Compose installed:

```bash
docker-compose up --build
```

This will start PostgreSQL, the backend, and the frontend automatically.

After containers are running, run migrations:

```bash
docker-compose exec backend npx prisma migrate dev --name init
docker-compose exec backend npx prisma db seed
```

---

## API Documentation (Swagger)

Once the backend is running, visit:

```
http://localhost:5000/api-docs
```

---

## Seed Data

The seed script creates the following test accounts:

| Email              | Password    | Role  |
|--------------------|-------------|-------|
| admin@example.com  | admin123    | ADMIN |
| rahul@example.com  | password123 | USER  |
| priya@example.com  | password123 | USER  |
| amit@example.com   | password123 | USER  |

---

## API Endpoints

### Auth
| Method | Endpoint               | Description     |
|--------|------------------------|-----------------|
| POST   | /api/v1/auth/register  | Register user   |
| POST   | /api/v1/auth/login     | Login user      |

### Tasks (Authenticated)
| Method | Endpoint            | Description      |
|--------|---------------------|------------------|
| POST   | /api/v1/tasks       | Create task      |
| GET    | /api/v1/tasks       | Get tasks        |
| GET    | /api/v1/tasks/:id   | Get task by ID   |
| PUT    | /api/v1/tasks/:id   | Update task      |
| DELETE | /api/v1/tasks/:id   | Delete task      |

### Admin (ADMIN only)
| Method | Endpoint             | Description       |
|--------|----------------------|-------------------|
| GET    | /api/v1/admin/users  | Get all users     |
| GET    | /api/v1/admin/tasks  | Get all tasks     |
| GET    | /api/v1/admin/stats  | Get statistics    |

---

## Environment Variables

| Variable       | Description                    | Default                    |
|----------------|--------------------------------|----------------------------|
| PORT           | Backend server port            | 5000                       |
| DATABASE_URL   | PostgreSQL connection string   | (required)                 |
| JWT_SECRET     | Secret key for JWT tokens      | (required)                 |
| JWT_EXPIRES_IN | Token expiration time          | 7d                         |
| CORS_ORIGIN    | Allowed frontend origin        | http://localhost:5173      |

---

## License

This project was built as an internship assignment.
