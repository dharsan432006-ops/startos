# Build and Deployment Guide

## Development Setup

```bash
# Prerequisites
# Node.js >=20.0.0, pnpm >=11.10.0

# Install dependencies
pnpm install

# Start development servers
pnpm run dev
```

The `dev` command runs:
- `turbo run dev --parallel` which starts both `apps/web` (Next.js dev server, port 3000) and `apps/api` (Express, port 4000)

## Build

```bash
pnpm run build
```

This runs `turbo run build`:
- `@startos/ui` → tsup (compiles src/ to dist/)
- `@startos/shared` → tsc (compiles src/ to dist/)
- `@startos/database` → prisma generate + tsc
- `@startos/ai` → tsc (compiles src/ to dist/)
- `apps/web` → next build
- `apps/api` → tsc (compiles src/ to dist/)

## Database Setup

```bash
# Generate Prisma client
pnpm --filter @startos/database exec prisma generate

# Run migrations (if using PostgreSQL)
pnpm --filter @startos/database exec prisma migrate dev

# Seed data (optional)
pnpm --filter @startos/database exec ts-node src/seed.ts
```

## Code Quality

```bash
# Lint all packages
pnpm run lint

# Type-check all packages
pnpm run typecheck

# Clean all build artifacts
pnpm run clean
```

## Environment Variables

See docs/34-environment-variables.md. Copy `.env.example` to `.env` and fill in values.

## Production Deployment

Not documented. No deployment scripts, container orchestration, or platform configuration exists. See docs/32-docker-and-infrastructure.md for Docker status.
