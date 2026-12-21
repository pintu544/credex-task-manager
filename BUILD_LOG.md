# Build Log

21 Dec 2026 (assignment received same day, due 27 Dec 2026):

1. Spec first (`spec/SPEC.md`): auth, protected dashboard, task CRUD, search/filters/sort/pagination, stats, validation, REST + consistent errors.
2. Scaffolded Next.js App Router app; `lib/db.js` (Neon + auto-schema), `lib/auth.js` (JWT cookie), `lib/validate.js` (Zod).
3. API routes: auth register/login/logout/me; tasks list/create; task update/delete — all user-scoped.
4. UI: register/login forms, dashboard with stat cards, create/edit form, search + status/priority filters, sort, pagination, loading/empty states, dark toggle.
5. Tests: `npm test` (node:test validation checks) — 3/3 passing.
6. Deployed to Vercel (env: `DATABASE_URL`, `JWT_SECRET`): https://credex-task-manager.vercel.app — verified register → login → CRUD → filters on the live URL.
7. README with setup + API table; repo metadata set on GitHub.
8. Added ARCHITECTURE/API/DECISIONS/BUILD_LOG/AI_USAGE/TESTING docs and a demo video of the live app.
