# Full-Stack Task Management App

A task manager with user accounts: sign up, log in, and manage your
own private list of tasks. Built with a Flask REST API backend and a
React frontend, connected over JWT-based authentication.

## Architecture

```
task-manager/
├── backend/              Flask REST API
│   ├── app.py             entry point (application factory)
│   ├── config.py          configuration (DB path, JWT secret)
│   ├── extensions.py      shared db/jwt instances
│   ├── models.py          User, Task (SQLAlchemy models)
│   ├── routes/
│   │   ├── auth.py         POST /api/auth/signup, /api/auth/login
│   │   └── tasks.py        GET/POST/PUT/DELETE /api/tasks
│   └── requirements.txt
└── frontend/             React + Vite
    └── src/
        ├── api.js          talks to the backend, attaches the JWT
        ├── AuthContext.jsx  who's logged in, app-wide
        ├── pages/           Login, Signup, Tasks
        └── components/      TaskForm, TaskItem
```

## Why these choices
- **JWT instead of session cookies** — the API and the frontend run on
  different origins (different ports in development, potentially
  different domains in production), so a stateless token sent in an
  `Authorization` header avoids cross-origin cookie complications.
- **SQLAlchemy ORM** instead of raw SQL (unlike Project 1) — once a
  schema has relationships (a User *has many* Tasks), an ORM makes
  those relationships and foreign-key constraints far less error-prone
  to manage by hand.
- **Every task query filtered by the logged-in user's ID** — this is
  the actual mechanism that makes it "multi-user": User A can never
  see, edit, or delete User B's tasks, enforced at the database query
  level, not just hidden in the UI.

## Setup

### Backend
```bash
cd backend
python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env            # optional: set your own JWT secret
python app.py
```
Runs on `http://127.0.0.1:5000`.

### Frontend
```bash
cd frontend
npm install
cp .env.example .env            # optional: change the API URL
npm run dev
```
Runs on `http://localhost:5173` (Vite will tell you the exact port).

Open the frontend URL, sign up for an account, and start adding tasks.

## API Reference

| Method | Endpoint | Auth required | Description |
|---|---|---|---|
| POST | `/api/auth/signup` | No | Create an account, returns a JWT |
| POST | `/api/auth/login` | No | Log in, returns a JWT |
| GET | `/api/tasks` | Yes | List the current user's tasks |
| POST | `/api/tasks` | Yes | Create a task |
| PUT | `/api/tasks/<id>` | Yes | Update a task (title/description/due date/completed) |
| DELETE | `/api/tasks/<id>` | Yes | Delete a task |

## Roadmap
- Containerize both services with Docker and deploy with CI/CD
  (this is exactly where Project 3 in this sequence picks up)
- Task categories/tags and due-date sorting
- Password reset flow
