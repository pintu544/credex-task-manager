# Testing

Automated: `npm test` runs `tests/validate.test.mjs` (Node's built-in test runner) — 3 tests covering the validation rules (title required, priority enum, status enum), all passing.

Manual verification on the live deployment (https://credex-task-manager.vercel.app):
- Register a new account → lands on dashboard; duplicate email → 409 error shown.
- Logout → dashboard redirects to login; wrong password → 401 error shown.
- Create tasks with each priority/status and a past due date → stat cards update, overdue count increments.
- Search by title text, filter by status and priority, sort by due date → list updates; pagination prev/next with >10 tasks.
- Edit a task, mark done/reopen, delete (with confirm) → list and stats refresh.
- Empty state shows when filters match nothing; loading state shows while fetching.
- Dark mode toggle; layout checked at mobile width.

Known limits: automated tests cover validation logic only (no API integration suite); auth/session behaviour was verified manually as above.
