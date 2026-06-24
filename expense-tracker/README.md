# Expense Tracker

Full-stack expense tracker built for the iauro assignment.

## Features

- User sign-up and login with JWT authentication
- Add, edit, delete, and list expenses
- Sortable expense table (Category, Amount, Created At, Updated At, Comments)
- Default sort: newest expenses first
- Dashboard with pie chart by category

## Tech Stack

- **Backend:** Node.js, Express, SQLite, JWT, bcrypt
- **Frontend:** React, Vite, Axios, Recharts

## Project Structure

```
expense-tracker/
├── backend/     # REST API
├── frontend/    # React UI
└── data/        # SQLite database (created on first run)
```

## Prerequisites

- Node.js 18 or later
- npm

## Setup

### 1. Backend

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

Backend runs at `http://localhost:5000`

### 2. Frontend

Open a new terminal:

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

Frontend runs at `http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/signup` | Create account |
| POST | `/api/auth/login` | Login and get JWT |
| GET | `/api/expenses` | List expenses |
| POST | `/api/expenses` | Create expense |
| PUT | `/api/expenses/:id` | Update expense |
| DELETE | `/api/expenses/:id` | Delete expense |
| GET | `/api/expenses/summary` | Category totals for chart |

## Environment Variables

### Backend (`backend/.env`)

```
PORT=5000
JWT_SECRET=change-this-to-a-secure-random-string
JWT_EXPIRES_IN=24h
FRONTEND_URL=http://localhost:5173
```

### Frontend (`frontend/.env`)

```
VITE_API_URL=http://localhost:5000/api
```

## Usage

1. Open `http://localhost:5173`
2. Sign up with email and password
3. Login
4. Add expenses from the Expenses page
5. Sort columns by clicking headers
6. View the pie chart on the Dashboard page

## Git Upload

```bash
git init
git add .
git commit -m "Initial commit: full-stack expense tracker"
git branch -M main
git remote add origin <your-repo-url>
git push -u origin main
```

## Notes

- SQLite database file is created automatically in `data/expense_tracker.db`
- Each user only sees their own expenses
- Passwords are hashed with bcrypt
- Protected API routes require a valid JWT token
