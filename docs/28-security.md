# Security

## Findings

### Critical
- **JWT secret fallback**: `apps/api/src/middleware/auth.ts:17` and `apps/api/src/routes/auth.ts:26` use `process.env.AUTH_SECRET || 'secret'`. If deployed without setting `AUTH_SECRET`, all JWT tokens are signed with the literal string `'secret'`.

### High
- **Auth bypass via client variable**: `NEXT_PUBLIC_DISABLE_AUTH` is embedded in client bundle; a user could set it via browser console to bypass frontend auth (though backend remains protected)
- **No input sanitization on chat/analysis routes**: User-provided content is stored and returned as-is, no input sanitization beyond Zod type validation
- **Helmet default config**: Using helmet defaults without CSP customization

### Medium
- **No CSRF**: No CSRF tokens anywhere; session cookie based auth is vulnerable to CSRF
- **No rate limits per endpoint**: Single global 100 req/min rate limit applies to all routes
- **No request size limits on auth routes**: The 10mb `express.json` limit is global
- **SQLite in production**: SQLite is not suitable for production web applications (no concurrent writes, no access control)

### Low
- **Password hashing**: bcrypt with 12 rounds (secure)
- **morgan 'dev' format**: Exposes request details in logs
- **Cookie naming**: `next-auth.session-token` (dev) vs `__Secure-next-auth.session-token` (production) — correct behavior
- **No Helmet CSP**: Default helmet only, no content security policy
- **CORS**: Restricted to `NEXT_PUBLIC_APP_URL` env var

## Dependencies

The following security-relevant packages are present:
- `helmet` (^8.0.0) — HTTP headers
- `cors` (^2.8.5) — CORS middleware
- `bcryptjs` (^2.4.3) — password hashing
- `jsonwebtoken` (^9.0.2) — JWT
- `jose` (^6.0.10) — JWT in edge runtime (added in previous session)
- `express-rate-limit` (^7.5.0) — rate limiting

Missing:
- No `csurf` or similar CSRF protection
- No input sanitization library (e.g., DOMPurify for HTML)
- No security audit script in CI
