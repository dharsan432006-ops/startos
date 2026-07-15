# Repository Inventory

## Top-Level Structure

```
startos/
├── .github/            # CI/CD
├── .opencode/          # OpenCode configuration
├── .turbo/             # Turborepo cache (build output, excluded)
├── apps/               # Application packages
│   ├── api/            # Express backend API
│   └── web/            # Next.js 15 frontend
├── docker/             # Docker compose + Dockerfiles
├── docs/               # Documentation (this directory)
├── packages/           # Shared library packages
│   ├── ai/             # AI provider system (LangChain.js)
│   ├── database/       # Prisma ORM client + schema
│   ├── shared/         # Shared types, constants, Zod schemas
│   └── ui/             # Reusable UI components
└── node_modules/       # Dependencies (excluded)
```

## Root Configuration Files

| File | Path | Purpose |
|------|------|---------|
| `package.json` | `/package.json` | Root workspace config, scripts, devDependencies |
| `pnpm-workspace.yaml` | `/pnpm-workspace.yaml` | pnpm workspace definition + allowed build deps |
| `pnpm-lock.yaml` | `/pnpm-lock.yaml` | Lockfile (not inspected) |
| `tsconfig.json` | `/tsconfig.json` | Base TypeScript config |
| `turbo.json` | `/turbo.json` | Turborepo task definitions |
| `.prettierrc` | `/.prettierrc` | Prettier config (no semi, single quotes, tailwind plugin) |
| `.gitignore` | `/.gitignore` | Ignored files |
| `.env.example` | `/.env.example` | Environment variable template |
| `README.md` | `/README.md` | Project overview (contains outdated claims) |
| `turbo-err.log` | `/turbo-err.log` | Previous build error log |
| `turbo-out.log` | `/turbo-out.log` | Previous build output log |

## Applications

### `apps/api` — Express Backend

**Configuration:**
- `apps/api/package.json` — Dependencies: express, prisma, socket.io, ioredis, bullmq, jsonwebtoken, bcryptjs, zod, etc.
- `apps/api/tsconfig.json` — ES2022 target, ESNext module, strict mode
- `apps/api/.env` — Local environment variables (not inspected for secrets)

**Source files (runtime):**
| File | Lines | Purpose |
|------|-------|---------|
| `src/index.ts` | 81 | Express app setup: middleware, Socket.io, Redis, health check, routes |
| `src/middleware/auth.ts` | 27 | JWT verification middleware (`authenticate`) |
| `src/middleware/error-handler.ts` | 10 | Global error handler |
| `src/middleware/validate.ts` | 22 | Zod schema validation middleware (`validate`) |
| `src/routes/index.ts` | 14 | Route aggregator |
| `src/routes/auth.ts` | 103 | Auth routes: register, login, me |
| `src/routes/chat.ts` | 70 | Chat routes: CRUD conversations + messages |
| `src/routes/analysis.ts` | 54 | Analysis routes: create/get analysis results |
| `src/routes/workspace.ts` | 61 | Workspace routes: create, get current, stats |

**Empty directories (27 AI module stubs):**
```
src/ai/analytics-engine/  src/ai/business-advisor/  src/ai/business-model/
src/ai/competitor-tracker/  src/ai/compintel/       src/ai/crm/
src/ai/document-generator/  src/ai/due-diligence/   src/ai/email-generator/
src/ai/financial-projection/  src/ai/forecastiq/    src/ai/founder-copilot/
src/ai/gtm-planner/       src/ai/investor-dashboard/  src/ai/investor-finder/
src/ai/market-analyzer/   src/ai/marketing/          src/ai/meeting-assistant/
src/ai/pitchdoctor/       src/ai/research-assistant/ src/ai/roadmap-generator/
src/ai/sales-copilot/     src/ai/startup-dashboard/  src/ai/swot-generator/
src/ai/task-planner/      src/ai/valuation/
```

**Empty directories (infrastructure stubs):**
```
src/controllers/    src/services/    src/jobs/    src/utils/    src/websocket/
```

### `apps/web` — Next.js 15 Frontend

**Configuration:**
- `apps/web/package.json` — Dependencies: next, react 19, framer-motion, next-auth, jose, zustand, tanstack-query, etc.
- `apps/web/next.config.ts` — 21 lines: image remote patterns, reactCompiler, ESLint ignore, serverExternalPackages, transpilePackages
- `apps/web/tsconfig.json` — Standard Next.js tsconfig with `@/*` path alias
- `apps/web/eslint.config.mjs` — Flat config extending `next/core-web-vitals`
- `apps/web/postcss.config.mjs` — Uses `@tailwindcss/postcss`
- `apps/web/.env` — Local env (not inspected for secrets)

**Pages (30 files):**
```
src/app/layout.tsx                    # Root layout (inline theme script)
src/app/page.tsx                      # Redirects to /landing
src/app/landing/page.tsx              # Landing page (9 sections)
src/app/login/page.tsx                # Login page (credentials + OAuth)
src/app/register/page.tsx             # Register page (form only, no API call)
src/app/dashboard/layout.tsx          # Dashboard layout (sidebar + topnav)
src/app/dashboard/page.tsx            # Dashboard overview
src/app/dashboard/loading.tsx         # Dashboard skeleton
src/app/dashboard/analytics/page.tsx  # Analytics dashboard
src/app/dashboard/analytics/loading.tsx
src/app/dashboard/chat/page.tsx       # AI Chat (simulated streaming)
src/app/dashboard/forecast-iq/page.tsx
src/app/dashboard/comp-intel/page.tsx
src/app/dashboard/pitch-doctor/page.tsx
src/app/dashboard/investor-finder/page.tsx
src/app/dashboard/market-analyzer/page.tsx
src/app/dashboard/swot/page.tsx
src/app/dashboard/gtm/page.tsx
src/app/dashboard/business-model/page.tsx
src/app/dashboard/financial/page.tsx
src/app/dashboard/valuation/page.tsx
src/app/dashboard/due-diligence/page.tsx
src/app/dashboard/competitor-tracker/page.tsx
src/app/dashboard/tasks/page.tsx
src/app/dashboard/kanban/page.tsx
src/app/dashboard/calendar/page.tsx
src/app/dashboard/email/page.tsx
src/app/dashboard/research-assistant/page.tsx
src/app/dashboard/document-generator/page.tsx
src/app/dashboard/settings/page.tsx
```

**Components (12 files):**
```
src/components/dashboard/sidebar.tsx          # Collapsible sidebar with nav sections
src/components/dashboard/top-nav.tsx           # Top nav with search, notifications, avatar
src/components/dashboard/command-palette.tsx   # Cmd+K global search palette
src/components/landing/hero-section.tsx        # Server component, CSS animations
src/components/landing/features-section.tsx    # Server component, CSS animations
src/components/landing/testimonials-section.tsx # Server component, CSS animations
src/components/landing/problem-solution-section.tsx # Server component, CSS animations
src/components/landing/footer-section.tsx     # Server component, CSS animations
src/components/landing/marquee-section.tsx    # Status unknown (not fully read)
src/components/landing/stats-section.tsx      # Status unknown (not fully read)
src/components/landing/pricing-section.tsx    # Status unknown (not fully read)
src/components/landing/faq-section.tsx        # Status unknown (not fully read)
```

**Library files (6 files):**
```
src/lib/auth.ts           # NextAuth v5 configuration (74 lines)
src/lib/dev-auth.ts        # Dev-only auth bypass (24 lines)
src/lib/mock-data.ts       # Mock data for all dashboard pages (877 lines)
src/lib/utils/cn.ts        # cn() utility
```

**Providers (3 files):**
```
src/providers/index.tsx          # Provider aggregation
src/providers/theme-provider.tsx # Theme context + localStorage persistence
src/providers/query-provider.tsx # TanStack Query provider
```

**Styles:**
```
src/styles/globals.css     # 282 lines: Tailwind v4, CSS variables, animations
```

**Middleware:**
```
src/middleware.ts           # 47 lines: jose-based session token verification
```

**Empty component directories:**
```
src/components/ai/     src/components/charts/    src/components/chat/
src/components/shared/ src/components/ui/
```

**Empty library directories:**
```
src/lib/api/   src/lib/hooks/   src/lib/store/   src/types/
```

## Packages

### `packages/ai` — AI Core (6 source files)

| File | Purpose |
|------|---------|
| `src/index.ts` | Barrel exports |
| `src/types.ts` | AI provider types, model config, RAG config |
| `src/agents/base.ts` | `AIAgent` class wrapping LangChain chat models |
| `src/providers/factory.ts` | `createModel()` factory for OpenAI/Anthropic/Google/Ollama |
| `src/embeddings/provider.ts` | `createEmbeddings()` for OpenAI/Google/Ollama |
| `src/rag/pipeline.ts` | `createRAGPipeline()` with ingest/retrieve/generateContext |

### `packages/database` — Database (3 source files)

| File | Purpose |
|------|---------|
| `src/index.ts` | Prisma client singleton |
| `prisma/schema.prisma` | Full schema: 27 models, 8 enums |
| `prisma/seed.ts` | Comprehensive seed: 13 users, 3 workspaces, tasks, etc. |

Binary: `prisma/dev.db` — SQLite database file (included in repo)

### `packages/shared` — Shared Types/Constants/Schemas (4 source files)

| File | Purpose |
|------|---------|
| `src/index.ts` | Barrel exports |
| `src/types/index.ts` | TypeScript types: User, Workspace, Conversation, etc. |
| `src/constants/index.ts` | AI_MODULES list, SUBSCRIPTION_PLANS, PAGINATION_DEFAULTS |
| `src/schemas/index.ts` | Zod schemas: login, register, workspace, conversation, message, aiAnalysis |

### `packages/ui` — UI Component Library (18 source files)

| File | Exports |
|------|---------|
| `src/index.ts` | Barrel: cn, Button, Card, Badge, Input, Skeleton, Avatar, EmptyState, ProgressBar, KpiCard, ChartWidget, DataTable |
| `src/utils.ts` | cn() utility |
| `src/button.tsx` | Button + buttonVariants (9 variants, 8 sizes) |
| `src/card.tsx` | Card + CardHeader/Title/Description/Content/Footer |
| `src/badge.tsx` | Badge + badgeVariants (8 variants, 3 sizes, dot option) |
| `src/input.tsx` | Input + Textarea (label, error, hint, icon support) |
| `src/skeleton.tsx` | Skeleton, SkeletonCard, SkeletonTable, SkeletonLine |
| `src/avatar.tsx` | Avatar (initials, image, status dot) |
| `src/empty-state.tsx` | EmptyState |
| `src/progress.tsx` | ProgressBar (5 variants, 3 sizes) |
| `src/kpi-card.tsx` | KpiCard (memoized, sparkline SVG, loading skeleton) |
| `src/chart-widget.tsx` | ChartWidget (loading state, size variants) |
| `src/data-table.tsx` | DataTable (generic, sortable, column render) |
| `src/modal.tsx` | Modal + ModalHeader/Title/Description/Body/Footer |
| `src/toast.tsx` | Toaster + toast() + useToast (4 variants, 5s auto-dismiss) |
| `src/tooltip.tsx` | TooltipProvider/Tooltip/TooltipTrigger/TooltipContent |
| `src/tabs.tsx` | Tabs + TabList/Trigger/Content (3 variants, 3 sizes) |
| `src/dropdown-menu.tsx` | DropdownMenu (custom, framer-motion animated) |

## Docker Files

| File | Purpose |
|------|---------|
| `docker/docker-compose.yml` | 4 services: postgres (pgvector), redis, api, web |
| `docker/Dockerfile.api` | Multi-stage: deps → builder → runner for Express API |
| `docker/Dockerfile.web` | Multi-stage: deps → builder → runner for Next.js web |

## CI/CD

| File | Purpose |
|------|---------|
| `.github/workflows/ci.yml` | 3 jobs: lint, typecheck, build on ubuntu-latest |

## Empty Directories Documented

Total: 34 empty directories across the repository.

| Directory | Intended Purpose (Inferred) | Status |
|-----------|----------------------------|--------|
| `apps/api/src/ai/*` (27 dirs) | AI module implementations | Empty stubs |
| `apps/api/src/controllers/` | Express controllers | Empty |
| `apps/api/src/services/` | Business logic services | Empty |
| `apps/api/src/jobs/` | BullMQ job processors | Empty |
| `apps/api/src/utils/` | Utility functions | Empty |
| `apps/api/src/websocket/` | Socket.io event handlers | Empty |
| `apps/web/src/components/ai/` | AI-specific React components | Empty |
| `apps/web/src/components/charts/` | Chart components | Empty |
| `apps/web/src/components/chat/` | Chat components | Empty |
| `apps/web/src/components/shared/` | Shared components | Empty |
| `apps/web/src/components/ui/` | Additional UI components | Empty |
| `apps/web/src/lib/api/` | API client functions | Empty |
| `apps/web/src/lib/hooks/` | Custom React hooks | Empty |
| `apps/web/src/lib/store/` | Zustand stores | Empty |
| `apps/web/src/types/` | Additional TypeScript types | Empty |

## Files Intentionally Not Inspected
- `node_modules/` — dependency output
- `.next/`, `.turbo/`, `dist/` — build output
- `pnpm-lock.yaml` — lockfile, too large for textual inspection
- `apps/api/dist/` — build output
- `apps/web/next-env.d.ts` — auto-generated Next.js type declarations
- `*.tsbuildinfo` — TypeScript incremental build cache
- `turbo-err.log`, `turbo-out.log` — previous build logs
