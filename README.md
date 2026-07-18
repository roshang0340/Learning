# Simple Login App (React + Express + SQL)

A minimal but complete login/registration system:

- **Frontend:** React (Vite)
- **Backend:** Node.js + Express (REST API)
- **Database:** SQLite (a real SQL database, stored in a local file — no server install needed). The SQL is standard, so you can swap in MySQL/Postgres later by changing only `database.js`.
- **Security:** passwords hashed with bcrypt, sessions handled with JWTs, parameterized SQL queries (no SQL injection).

## Project structure

```
login-app/
├── backend/
│   ├── server.js        # Express API (register, login, me)
│   ├── database.js      # SQLite connection + users table schema
│   ├── package.json
│   └── .env.example
└── frontend/
    ├── src/
    │   ├── App.jsx       # Login/signup form + logged-in dashboard
    │   ├── main.jsx
    │   └── index.css
    ├── index.html
    ├── package.json
    └── vite.config.js
```

## How to run it

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env    # optionally edit JWT_SECRET
npm start
```

This starts the API on **http://localhost:4000** and creates `users.db` (SQLite file) automatically on first run, with a `users` table:

```sql
CREATE TABLE users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
```

### 2. Frontend

In a second terminal:

```bash
cd frontend
npm install
npm run dev
```

This starts the React app on **http://localhost:5173** and proxies `/api/*` requests to the backend, so it just works out of the box.

Open http://localhost:5173, sign up with a name/email/password, and you're in. Refreshing the page keeps you logged in (the JWT is stored in `localStorage` and re-validated against `/api/me`).

## API reference

| Method | Route            | Body                              | Returns                     |
|--------|------------------|------------------------------------|------------------------------|
| POST   | `/api/register`  | `{ name, email, password }`        | `{ token, user }`            |
| POST   | `/api/login`     | `{ email, password }`              | `{ token, user }`            |
| GET    | `/api/me`        | — (send `Authorization: Bearer <token>`) | `{ user }`             |

## Notes / next steps for production

- Swap SQLite for MySQL/Postgres by replacing `database.js` with a client for that database — the SQL statements in `server.js` are standard and need little to no change.
- Set a strong, random `JWT_SECRET` in `.env` and never commit `.env`.
- Add HTTPS, rate limiting on `/api/login`, and email verification before going live.
