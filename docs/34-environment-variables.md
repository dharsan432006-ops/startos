# Environment Variables

Reference: `.env.example` (root), `apps/web/.env.example`, and actual usage across codebase.

## Required for Production

| Variable | Used In | Required | Default | Notes |
|----------|---------|----------|---------|-------|
| `DATABASE_URL` | packages/database | Yes | — | SQLite path or PostgreSQL URL |
| `AUTH_SECRET` | apps/api | Yes | `'secret'` | Weak default — must override |
| `PORT` | apps/api | No | `4000` | |
| `NEXT_PUBLIC_APP_URL` | apps/api | Yes | — | CORS origin, Socket.io |
| `OPENAI_API_KEY` | packages/ai | No | — | AI features |
| `ANTHROPIC_API_KEY` | packages/ai | No | — | AI features |
| `NEXT_PUBLIC_APP_NAME` | apps/web | No | — | Display name |

## Optional Variables

| Variable | Used In | Default | Purpose |
|----------|---------|---------|---------|
| `REDIS_URL` | apps/api | `redis://localhost:6379` | Session/queue backend |
| `CLOUDINARY_CLOUD_NAME` | apps/web | — | Image upload |
| `CLOUDINARY_API_KEY` | apps/web | — | Image upload |
| `CLOUDINARY_API_SECRET` | apps/web | — | Image upload |
| `AUTH_GOOGLE_ID` | apps/web | — | Google OAuth |
| `AUTH_GOOGLE_SECRET` | apps/web | — | Google OAuth |
| `AUTH_GITHUB_ID` | apps/web | — | GitHub OAuth |
| `AUTH_GITHUB_SECRET` | apps/web | — | GitHub OAuth |
| `NEXT_PUBLIC_DISABLE_AUTH` | apps/web | — | Dev-only (true/false) |
| `NEXT_PUBLIC_SENTRY_DSN` | apps/web | — | Error tracking |
| `NEXT_PUBLIC_POSTHOG_KEY` | apps/web | — | Analytics |
| `NEXT_PUBLIC_POSTHOG_HOST` | apps/web | — | Analytics host |
| `SMTP_HOST` | apps/api | — | Email (not used) |
| `SMTP_PORT` | apps/api | — | Email (not used) |
| `SMTP_USER` | apps/api | — | Email (not used) |
| `SMTP_PASS` | apps/api | — | Email (not used) |
| `RESEND_API_KEY` | apps/api | — | Email (not used) |

## Pattern

- `NEXT_PUBLIC_*` variables are embedded in the client bundle (Next.js convention)
- API variables are loaded at runtime via `dotenv/config`
- No validation at startup — missing variables cause runtime errors
- No `.env` file in repository (gitignored)
