# Credex Task Management System — Spec
Requirements: register/login (bcrypt hashing, httpOnly JWT cookie), protected dashboard, task CRUD (title, description, priority, status, due date), search + status/priority filters, sort + pagination, dashboard stats, FE+BE validation (Zod), REST APIs, consistent error JSON, responsive UI with loading/empty states, dark mode toggle.
Stack: Next.js (App Router) full-stack, Neon Postgres via @neondatabase/serverless, tables credex_users/credex_tasks (auto-created), deployed Vercel.
API: POST /api/auth/register|login|logout, GET /api/auth/me, GET/POST /api/tasks, PATCH/DELETE /api/tasks/:id. All task queries scoped to session user.
