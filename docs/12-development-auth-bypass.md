# Development Auth Bypass

## Overview

File: `apps/web/src/lib/dev-auth.ts`

The auth bypass allows development without a running backend or database.

## Mechanism

```typescript
export const isAuthDisabled =
  process.env.NEXT_PUBLIC_DISABLE_AUTH === 'true' &&
  process.env.NODE_ENV !== 'production'
```

Both conditions must be true:
1. `NEXT_PUBLIC_DISABLE_AUTH` environment variable must be set to `'true'`
2. `NODE_ENV` must NOT be `'production'`

## Mock User

```typescript
MOCK_USER = {
  id: 'dev-mock-user-id',
  name: 'Alex Turner',
  email: 'alex@startos.local',
  image: null,
  role: 'OWNER',
  plan: 'Free Plan',
}

MOCK_SESSION = {
  user: { ...MOCK_USER },
  apiToken: 'dev-mock-token',
  expires: '<1 year from now>',
}
```

## Impact on Middleware

File: `apps/web/src/middleware.ts:23-27`

When auth is disabled:
- Attaches mock user to all requests via `req.auth = { user: MOCK_USER }`
- Redirects `/login` and `/register` to `/dashboard`
- Allows all dashboard routes without authentication

## Impact on Auth Library

File: `apps/web/src/lib/auth.ts:10-15`

When auth is disabled:
- `auth()` returns mock session
- `signIn()` returns `{ ok: true, error: null }`
- `signOut()` is a no-op
- `handlers.GET` and `handlers.POST` return empty responses

## Impact on Login/Register Pages

- Login page (`login/page.tsx:14-16`): Redirects to `/dashboard` if `NEXT_PUBLIC_DISABLE_AUTH === 'true'`
- Register page (`register/page.tsx:13-15`): Same redirect behavior

## Safety Assessment

- Production guard (`NODE_ENV !== 'production'`) is reliable at the framework level
- `NEXT_PUBLIC_*` prefix means the variable is bundled into client JavaScript
- The bypass is **client-only**: the Express API still enforces JWT authentication
- In production, `NEXT_PUBLIC_DISABLE_AUTH` would be undefined or 'false', so `isAuthDisabled` evaluates to `false`
- The mock session cannot access real API data because the API has no mock mode
