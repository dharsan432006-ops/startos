# Monorepo Architecture

## Build System: Turborepo

- Config: `/turbo.json`
- Caching: All tasks except `dev` and `clean` are cached
- Pipeline: `build` depends on `^build` (upstream packages build first)
- Outputs: `.next/**` for web, `dist/**` for api

## Workspace Layout

```
root package.json  ← pnpm workspace, scripts (dev/build/lint/typecheck/clean)
├── apps/
│   ├── api/       ← @startos/api (Express)
│   └── web/       ← @startos/web (Next.js)
└── packages/
    ├── ai/        ← @startos/ai (LangChain providers)
    ├── database/  ← @startos/database (Prisma)
    ├── shared/    ← @startos/shared (types/schemas/constants)
    └── ui/        ← @startos/ui (React components)
```

## Dependency Graph (Build Order)

```
packages/database    (no internal deps)
packages/shared      (no internal deps)
packages/ai          (depends on @langchain/* - external only)
packages/ui          (depends on framer-motion, lucide-react, class-variance-authority)
apps/api             (depends on @startos/database, @startos/ai, @startos/shared)
apps/web             (depends on @startos/shared, @startos/ui)
```

## Package Manager Configuration

File: `/pnpm-workspace.yaml`

Allows builds for: `@prisma/client`, `@prisma/engines`, `esbuild`, `sharp`, `prisma`, `postgresql`, and related native binaries.

## Scripts (from root `package.json`)

| Command | Function |
|---------|----------|
| `pnpm dev` | `turbo dev` — runs all dev scripts in parallel |
| `pnpm build` | `turbo build` — builds all packages and apps |
| `pnpm lint` | `turbo lint` — lints all packages and apps |
| `pnpm typecheck` | `turbo typecheck` — typechecks all |
| `pnpm clean` | `turbo clean` — cleans build outputs |
| `pnpm db:generate` | Runs `prisma generate` in database package |
| `pnpm db:migrate` | Runs `prisma migrate dev` in database package |
| `pnpm db:seed` | Runs seed script via tsx |
| `pnpm docker:up` | `docker compose -f docker/docker-compose.yml up -d` |
