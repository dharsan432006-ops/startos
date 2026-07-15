# Known Bugs and Issues

## Critical

1. **Analysis status stuck at PENDING forever** — `POST /api/analyze/:module` creates records with `status: 'PENDING'` but no worker exists to process them. All analyses remain pending indefinitely.

2. **JWT secret fallback to 'secret'** — `apps/api/src/middleware/auth.ts:17` and `apps/api/src/routes/auth.ts:26` default to `'secret'` if `AUTH_SECRET` env var is not set. Every instance would share the same signing key.

3. **Duplicate Toaster instances** — `<Toaster />` from `sonner` is mounted both in the root `Providers` layout and the dashboard layout, creating duplicate toast containers.

## Medium

4. **Dockerfile incompatible** — `apps/api/Dockerfile` uses `npm ci` but the repo uses pnpm workspaces. The build will fail on `npm install` and the Dockerfile doesn't compile TypeScript.

5. **PostgreSQL in compose, SQLite in Prisma** — `docker-compose.yml` provides PostgreSQL but the Prisma schema uses SQLite.

6. **Sidebar missing navigation items** — Competitor Tracker, Research Assistant, and Document Generator pages are not linked in the sidebar nav.

7. **Command palette not integrated** — `command-palette.tsx` exists but is not imported or triggered from any layout or component.

8. **Seed script not automated** — No npm script for seeding the database. Must be run manually with `ts-node`.

## Low

9. **morgan 'dev' format in API** — Logs all request details including potentially sensitive information.

10. **Unused AI initialization** — `apps/api/src/index.ts` stores `initializeAI()` result in `ai` variable but never uses it.

11. **Hardcoded user avatar** — User is "Alex Turner" with initials "AT" — pure mock data not tied to any authenticated user.

12. **Register page creates no user** — Registration UI shows a form but `handleRegister` calls `setTimeout` and redirects without creating an account via API.

13. **No not-found.tsx** — Missing custom 404 page. Non-existent routes show Next.js default 404.

14. **No error.tsx** — No error boundaries at any level. Client component errors crash the full app.

15. **Redis connection failure silently ignored** — `apps/api/src/index.ts` warns on Redis failure but continues without it, and then never uses Redis anyway.
