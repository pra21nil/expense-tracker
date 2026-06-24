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

