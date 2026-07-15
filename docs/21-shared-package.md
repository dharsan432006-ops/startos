# Shared Package

## Overview

`packages/shared/` — shared validation schemas and types.

Location: `packages/shared/src/`

## Files

### `index.ts`
Re-exports everything from `./schemas` and `./types`.

### `schemas/index.ts`
Re-exports from `./auth.ts`.

### `schemas/auth.ts`
Zod schemas for authentication validation:
- `loginSchema`: `{ email: z.string().email(), password: z.string().min(1) }`
- `registerSchema`: `{ email: z.string().email(), name: z.string().min(1), password: z.string().min(8) }`
- `LoginInput` / `RegisterInput` — inferred types

### `types/index.ts`
Exports:
- `UserRole` — string union: `'OWNER' | 'ADMIN' | 'MEMBER' | 'VIEWER'`
- `AnalysisStatus` — string union: `'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED'`
- Duplicates the Prisma `Role` and `Status` enums as string unions

### `@startos/database` dependency
Import of `Role` enum from `@startos/database` in `types/index.ts` creates a circular-seeming dependency (shared depends on database). However, the `Role` and `Status` string unions are standalone and don't use Prisma types — the import may be for re-export compatibility.

## Consumers

| Consumer | Usage |
|----------|-------|
| `apps/api/src/routes/auth.ts` | Validates login/register body with Zod schemas |
| `apps/web/src/lib/mock-data` | Imports `UserRole`, `AnalysisStatus` types |
| `packages/database/src/seed.ts` | Imports `Role` enum (re-exported) |
