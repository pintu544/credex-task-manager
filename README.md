# Credex Task Manager

Full-stack Task Management System built for the Credex Web Development Intern assignment.

**Live:** https://credex-task-manager.vercel.app
**Repo:** https://github.com/pintu544/credex-task-manager

## Features
- Register / login with bcrypt password hashing and httpOnly JWT session cookie
- Protected dashboard (unauthenticated users are redirected to login)
- Task CRUD: title, description, priority (low/medium/high), status (todo/in progress/done), due date
- Search, status & priority filters, sort (newest / due date), pagination
- Dashboard stats: total, todo, in progress, done, overdue
- Form validation on frontend and backend (Zod), consistent JSON error responses
- Responsive UI, loading and empty states, dark mode toggle

## Tech stack
Next.js (App Router, full-stack) · React · Neon Postgres (`@neondatabase/serverless`) · bcryptjs · Zod · Vercel

## Setup
```bash
npm install
cp .env.example .env.local   # fill DATABASE_URL and JWT_SECRET
npm run dev                  # http://localhost:3000
npm test
```
Tables `credex_users` / `credex_tasks` are auto-created on first API call.

## Environment variables
| Name | Purpose |
|---|---|
| `DATABASE_URL` | Neon Postgres connection string |
| `JWT_SECRET` | Secret used to sign session tokens |

## API documentation
| Method | Route | Auth | Body / Query | Response |
|---|---|---|---|---|
| POST | `/api/auth/register` | – | `{name,email,password}` | `201 {user}` + session cookie |
| POST | `/api/auth/login` | – | `{email,password}` | `{user}` + session cookie |
| POST | `/api/auth/logout` | – | – | `{ok:true}` |
| GET | `/api/auth/me` | ✓ | – | `{user}` |
| GET | `/api/tasks` | ✓ | `?search&status&priority&sort&page&limit` | `{tasks,total,page,pages,stats}` |
| POST | `/api/tasks` | ✓ | `{title,description,priority,status,dueDate}` | `201 {task}` |
| PATCH | `/api/tasks/:id` | ✓ | partial task fields | `{task}` |
| DELETE | `/api/tasks/:id` | ✓ | – | `{ok:true}` |

Errors: `{error, details?}` with 400 validation / 401 unauthenticated / 404 not found / 409 duplicate email.
All task queries are scoped to the signed-in user.

## Screenshots
![Dashboard](public/screenshot.png)
