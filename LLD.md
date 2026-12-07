# Low-Level Design (LLD) — DevFolio

## 1. Module Breakdown (`app.js`)
- `PROJECTS`: Constant array of project metadata (`slug`, `title`, `category`, `summary`, `repo`, `stack`).
- `createProjectFilter(projects)`: Factory returning a closure over a `Map` cache to memoize category filter queries.
- `fetchStatsWithCallback(slug, cb)` & `fetchProjectStats(slug)`: Demonstrates callback-to-Promise conversion and `async/await` consumption.
- `scheduleUiFlush(onMicrotask, onMacrotask)`: Schedules microtask (`queueMicrotask`) and macrotask (`setTimeout(..., 0)`).
- `validateContactForm({ name, email, message })`: Pure validation function returning `{ valid, errors, sanitized }`.
- `parseHashRoute(hash)`: Regex-based hash route parser returning `{ route, slug }`.
- `escapeHtml(value)`: Hoisted helper escaping `<`, `>`, `&`, `"` before DOM insertion.

## 2. Verification (`tests/app.test.mjs`)
- 5 unit tests covering closure memoization, Promise rejection/resolution, microtask-before-macrotask ordering, form validation, and hash route parsing.
