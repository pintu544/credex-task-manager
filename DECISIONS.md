# Decisions

- **One Next.js app for frontend + API** instead of separate Express server: fewer moving parts, one Vercel deploy, route handlers are plain REST. Trade-off: tied to Next conventions.
- **Neon Postgres + serverless HTTP driver**: real relational storage that works from Vercel functions without pool exhaustion. Tables prefixed `credex_` so the database can be shared safely.
- **Auto-create schema on first request** (`IF NOT EXISTS`): zero-setup deploys for an assignment-sized app; a production app would use versioned migrations.
- **Hand-rolled HS256 JWT in an httpOnly cookie** (Node `crypto`, timing-safe compare) instead of an auth library: small, auditable, no extra dependency; cookie is not readable from JS, mitigating XSS token theft. 7-day expiry, no refresh-token rotation (acceptable scope here).
- **bcryptjs** for password hashing (pure JS, no native build issues on Vercel).
- **Zod schemas shared by API routes**, with the same rules checked in the forms: one source of truth for validation, field-level error details returned to the UI.
- **Stats computed in the list endpoint** rather than a separate `/stats` route: dashboard needs both together, one round trip.
- **Pagination server-side** (`page`/`limit`, default 10) with search/filter/sort in SQL, so the client stays light as tasks grow.
- **Plain CSS** (`app/globals.css`) with a dark-mode class toggle instead of a UI framework: assignment scope, no design-system overhead.
