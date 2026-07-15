# Project Overview

## What StartOS Is

StartOS is a monorepo containing an AI-powered SaaS platform targeting startup founders. It provides a dashboard with 26+ AI module pages, an AI chat interface, analytics, landing page, authentication, and task/calendar/email tools — all presented as an integrated operating system for running a startup.

## What StartOS Is Not (Contradictions with README)

The project `README.md` at `/README.md` makes several claims that are **not supported by the current codebase**:

| Claim in README | Reality | Evidence |
|-----------------|---------|----------|
| "Production-ready" | Pre-production; 34 empty directories, no tests | `/apps/api/src/ai/*` (all empty), `/docs/35-testing.md` |
| "PostgreSQL with pgvector" | Uses SQLite locally | `packages/database/prisma/schema.prisma:6` — `provider = "sqlite"` |
| "Redis for caching + BullMQ job queues" | Redis connection is try/caught and unused; BullMQ in deps but never imported | `apps/api/src/index.ts:18-22` |
| "Recharts for data visualization" | Recharts removed from dependencies | Not in `apps/web/package.json` |
| "Three.js / @react-three/fiber for 3D" | Three.js removed from dependencies | Not in `apps/web/package.json` |
| "GSAP" for animations | GSAP removed from dependencies | Not in `apps/web/package.json` |
| "Socket.io for real-time collaboration" | Socket.io server initialized but has no event handlers beyond `join-workspace` | `apps/api/src/index.ts:58-68` |
| "26+ AI-powered modules" | All 27 AI module directories are empty | `apps/api/src/ai/*` |
| "RAG pipeline with vector embeddings" | RAG pipeline code exists but is never called from any route | `packages/ai/src/rag/pipeline.ts` |
| "2FA support" | 2FA fields exist in Prisma schema but no UI or API implementation | `packages/database/prisma/schema.prisma:86-87` |
| "PWA ready" | No service worker, manifest, or PWA configuration | Confirmed absent |

## Project Version
- Name: `@startos/root` (no explicit workspace root name)
- Version: `0.1.0`
- Status: Pre-release / prototype
- Package manager: `pnpm@11.10.0`
- Node requirement: `>=20.0.0`

## Repository Status
- No `.git` directory present
- No git history available
- No tests exist anywhere in the repository
- No lint or typecheck has been verified passing
