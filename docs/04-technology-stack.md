# Technology Stack

## Frontend

| Technology | Version | Usage | File Evidence |
|------------|---------|-------|---------------|
| Next.js | 15.2.0 | App Router, React 19 | `apps/web/package.json` |
| React | 19.0.0 | UI rendering | `apps/web/package.json` |
| TypeScript | 5.7.0 | Strict mode | Root `tsconfig.json` |
| Tailwind CSS | 4.0.0 | Styling via PostCSS | `apps/web/package.json`, `postcss.config.mjs` |
| Framer Motion | 11.15.0 | Animations on all dashboard pages | `apps/web/package.json` |
| TanStack Query | 5.62.0 | Data fetching (unused in pages) | `apps/web/package.json`, `query-provider.tsx` |
| Zustand | 5.0.0 | State management (no stores exist) | `apps/web/package.json` |
| NextAuth | 5.0.0-beta.25 | Authentication | `apps/web/package.json`, `lib/auth.ts` |
| jose | 6.2.3 | JWT decryption in middleware | `apps/web/package.json`, `middleware.ts` |
| Radix UI | Various | Primitive components (dialog, dropdown, tooltip, etc.) | `apps/web/package.json` |
| Lucide React | 0.468.0 | Icons | `apps/web/package.json` |
| Sonner | 1.7.0 | Toast notifications | `apps/web/package.json`, `providers/index.tsx` |
| react-hook-form | 7.54.0 | Forms (not used in current pages) | `apps/web/package.json` |
| cmdk | 1.0.4 | Command palette (not used — custom implementation) | `apps/web/package.json` |

## Backend

| Technology | Version | Usage | File Evidence |
|------------|---------|-------|---------------|
| Node.js | 20+ | Runtime | `package.json` engines |
| Express | 4.21.0 | HTTP server | `apps/api/package.json` |
| Prisma | 6.1.0 | ORM with SQLite | `packages/database/package.json` |
| Socket.io | 4.8.0 | WebSocket server | `apps/api/package.json`, `src/index.ts` |
| ioredis | 5.4.0 | Redis client (try/caught, unused) | `apps/api/package.json`, `src/index.ts:18-22` |
| BullMQ | 5.34.0 | Job queues (never imported) | `apps/api/package.json` |
| jsonwebtoken | 9.0.2 | JWT signing/verification | `apps/api/package.json`, `src/middleware/auth.ts` |
| bcryptjs | 2.4.3 | Password hashing | `apps/api/package.json` |
| Zod | 3.24.0 | Schema validation | `apps/api/package.json`, `packages/shared/package.json` |
| Helmet | 8.0.0 | Security headers | `apps/api/package.json`, `src/index.ts` |
| express-rate-limit | 7.5.0 | Rate limiting | `apps/api/package.json` |
| multer | 1.4.5-lts.1 | File uploads (never used) | `apps/api/package.json` |
| nodemailer | 6.9.0 | Email (never used) | `apps/api/package.json` |
| swagger-jsdoc/UI | — | API docs (never configured) | `apps/api/package.json` |

## AI Stack

| Technology | Usage | File Evidence |
|------------|-------|---------------|
| LangChain.js | Chat model abstraction | `packages/ai/package.json` (not listed — used via source imports) |
| @langchain/openai | OpenAI provider | `packages/ai/src/providers/factory.ts` |
| @langchain/anthropic | Claude provider | `packages/ai/src/providers/factory.ts` |
| @langchain/google-genai | Gemini provider | `packages/ai/src/providers/factory.ts` |
| Ollama (via initChatModel) | Local LLM | `packages/ai/src/providers/factory.ts` |

Note: `packages/ai/package.json` does not list LangChain dependencies — they are likely resolved through hoisting from the root or another package.

## Infrastructure (Docker)

| Service | Image | Port |
|---------|-------|------|
| PostgreSQL | pgvector/pgvector:pg17 | 5432 |
| Redis | redis:7-alpine | 6379 |
| API | Custom build (Dockerfile.api) | 4000 |
| Web | Custom build (Dockerfile.web) | 3000 |
