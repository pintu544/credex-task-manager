# Architecture

Full-stack Next.js 15 (App Router) app: React pages and REST route handlers in one codebase, deployed on Vercel. Data lives in Neon Postgres via `@neondatabase/serverless` (HTTP driver, no connection pool to manage on serverless).

```
Browser (React client components)
  /register /login        components/AuthForm.js
  /dashboard              app/dashboard/page.js (stats, form, filters, list)
        |  fetch() JSON, session cookie sent automatically
Next.js route handlers (app/api/**)
  auth/register|login|logout|me     tasks (GET/POST)   tasks/[id] (PATCH/DELETE)
        |  lib/validate.js (Zod schemas + error helpers)
        |  lib/auth.js (HS256 JWT sign/verify, httpOnly cookie)
        |  lib/db.js (Neon client + auto-create schema)
Neon Postgres: credex_users, credex_tasks (user_id FK, ON DELETE CASCADE)
```

- Auth: passwords hashed with bcryptjs; session is a self-signed HS256 JWT (`credex_token`, httpOnly, SameSite=Lax, Secure in production, 7-day expiry) verified with `crypto.timingSafeEqual`.
- Every task query is scoped `WHERE user_id = <session user>`, so users only ever see their own tasks; PATCH/DELETE of another user's id returns 404.
- Schema is created idempotently on first API call (`CREATE TABLE IF NOT EXISTS`), so a fresh Neon database needs no migration step.
- Stats (total/todo/in_progress/done/overdue) are computed server-side in the tasks list response; overdue = due_date < today and status != done.
- Env: `DATABASE_URL`, `JWT_SECRET` (see `.env.example`).
