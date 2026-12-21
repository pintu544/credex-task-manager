# API

Base: https://credex-task-manager.vercel.app — all bodies JSON. Errors: `{ "error": "...", "details"?: [{field, message}] }` with 400 validation, 401 unauthenticated, 404 not found, 409 duplicate email.

| Method | Route | Auth | Body / Query | Success |
|---|---|---|---|---|
| POST | `/api/auth/register` | – | `{name, email, password}` (name 2+, password 6+) | `201 {user:{id,name,email}}` + session cookie |
| POST | `/api/auth/login` | – | `{email, password}` | `200 {user}` + session cookie; 401 on wrong credentials |
| POST | `/api/auth/logout` | – | – | `200 {ok:true}`, cookie cleared |
| GET | `/api/auth/me` | ✓ | – | `200 {user}`; 401 if no/expired session |
| GET | `/api/tasks` | ✓ | `?search=&status=todo\|in_progress\|done&priority=low\|medium\|high&sort=new\|due&page=1&limit=10` | `200 {tasks,total,page,pages,stats:{total,todo,in_progress,done,overdue}}` |
| POST | `/api/tasks` | ✓ | `{title*, description?, priority?, status?, dueDate? (YYYY-MM-DD or null)}` | `201 {task}` |
| PATCH | `/api/tasks/:id` | ✓ | any subset of task fields | `200 {task}`; 404 if not owned/found |
| DELETE | `/api/tasks/:id` | ✓ | – | `200 {ok:true}`; 404 if not owned/found |

Example:
```bash
curl -c cookies.txt -X POST https://credex-task-manager.vercel.app/api/auth/register \
  -H 'Content-Type: application/json' \
  -d '{"name":"Demo","email":"demo@example.com","password":"secret1"}'
curl -b cookies.txt -X POST https://credex-task-manager.vercel.app/api/tasks \
  -H 'Content-Type: application/json' \
  -d '{"title":"Ship assignment","priority":"high","dueDate":"2026-12-27"}'
curl -b cookies.txt "https://credex-task-manager.vercel.app/api/tasks?status=todo&sort=due"
```
Validation is Zod on the server (`lib/validate.js`) mirrored by checks in the forms, so bad input fails fast in the UI and is still rejected by the API.
