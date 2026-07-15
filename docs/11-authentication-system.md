# Authentication System

There are two separate authentication systems:

## 1. NextAuth v5 (Frontend)

File: `apps/web/src/lib/auth.ts`

- Uses `next-auth` with providers: Google, GitHub, Credentials
- Credentials provider calls `POST /api/auth/login` on the Express API
- JWT session strategy
- Callbacks pass `apiToken` from user to session
- Exports `handlers`, `signIn`, `signOut`, `auth`
- When `isAuthDisabled` is true, exports mock implementations

## 2. Express JWT Auth (Backend)

File: `apps/api/src/middleware/auth.ts`

- Uses `jsonwebtoken` for token verification
- Expects `Bearer <token>` in Authorization header
- Exports `AuthRequest` type (extends Express Request with `userId`, `workspaceId`)
- Secret falls back to `'secret'` if `AUTH_SECRET` env var not set

## API Auth Routes

File: `apps/api/src/routes/auth.ts`

| Endpoint | Method | Body | Response |
|----------|--------|------|----------|
| `/api/auth/register` | POST | `{ email, password, name }` | `{ token, user }` |
| `/api/auth/login` | POST | `{ email, password }` | `{ token, user }` |
| `/api/auth/me` | GET | Bearer token in header | User with workspaces |

- Registration: creates user with bcrypt-hashed password (12 rounds), returns JWT
- Login: verifies credentials, returns JWT (7-day expiry)
- Me: verifies token, returns user with workspace memberships
- Validates input with Zod schemas (`loginSchema`, `registerSchema` from `@startos/shared`)

## Protected API Routes

The following routers apply `authenticate` middleware to all routes:
- `chatRouter` (file: `apps/api/src/routes/chat.ts`)
- `analysisRouter` (file: `apps/api/src/routes/analysis.ts`)
- `workspaceRouter` (file: `apps/api/src/routes/workspace.ts`)

## Web Middleware

File: `apps/web/src/middleware.ts`

- Uses `jose` library directly (not `next-auth`'s middleware)
- Decrypts the `next-auth.session-token` cookie
- Redirects unauthenticated users from `/dashboard/*` to `/login`
- Redirects authenticated users from `/login`/`/register` to `/dashboard`
- Auth matcher excludes `/api`, `/_next/*`, `/favicon.ico`, `/landing`

## Security Concerns

| Issue | Severity | Detail |
|-------|----------|--------|
| Weak JWT secret fallback | **High** | `process.env.AUTH_SECRET || 'secret'` in `apps/api/src/middleware/auth.ts:17` and `apps/api/src/routes/auth.ts:26` |
| NEXT_PUBLIC_* auth flag | **Medium** | `NEXT_PUBLIC_DISABLE_AUTH` is client-accessible; exposes bypass mechanism |
| Same cookie for all routes | **Low** | Session cookie name differs by NODE_ENV but content is the same |
| No CSRF protection | **Medium** | No CSRF tokens in API requests |
| No rate limiting on auth | **Low** | Rate limiter is global (100 req/min) not per-endpoint |
