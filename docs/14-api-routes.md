# API Routes

## Route Aggregator

File: `apps/api/src/routes/index.ts`

Mounts:
- `/auth` → `authRouter`
- `/chat` → `chatRouter`
- `/analyze` → `analysisRouter`
- `/workspace` → `workspaceRouter`

All paths are under `/api` (e.g., `/api/auth/login`).

## Auth Routes

File: `apps/api/src/routes/auth.ts`

| Method | Path | Auth | Body/Params | Response |
|--------|------|------|-------------|----------|
| POST | `/api/auth/register` | None | `{ email, password, name }` | `{ token, user }` — 201 |
| POST | `/api/auth/login` | None | `{ email, password }` | `{ token, user }` |
| GET | `/api/auth/me` | Bearer JWT | — | User with workspace memberships |

## Chat Routes

File: `apps/api/src/routes/chat.ts` (all require authentication)

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/chat/conversations` | List user's conversations (latest 50) |
| POST | `/api/chat/conversations` | Create conversation |
| GET | `/api/chat/conversations/:id/messages` | Get conversation messages |
| POST | `/api/chat/conversations/:id/messages` | Add message to conversation |

## Analysis Routes

File: `apps/api/src/routes/analysis.ts` (all require authentication)

| Method | Path | Description |
|--------|------|-------------|
| POST | `/api/analyze/:module` | Start analysis (creates PENDING record) |
| GET | `/api/analyze/` | List user's analyses (latest 50) |
| GET | `/api/analyze/:id` | Get specific analysis result |

Note: All analyses are created as `PENDING` and never processed — there are no background workers to execute them.

## Workspace Routes

File: `apps/api/src/routes/workspace.ts` (all require authentication)

| Method | Path | Description |
|--------|------|-------------|
| POST | `/api/workspace/` | Create workspace (creator becomes OWNER) |
| GET | `/api/workspace/current` | Get current workspace with members |
| GET | `/api/workspace/:id/stats` | Get workspace stats (conversations, projects, members count) |

## Health Check

| Method | Path | Auth | Response |
|--------|------|------|----------|
| GET | `/api/health` | None | `{ status: 'ok', timestamp, uptime }` |
