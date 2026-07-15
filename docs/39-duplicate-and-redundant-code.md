# Duplicate and Redundant Code

## Duplicate cn() Utility

The `cn()` function (`clsx` + `tailwind-merge`) is defined in two places with identical logic:
1. `packages/ui/src/lib/utils.ts` (exported from `@startos/ui`)
2. `apps/web/src/lib/utils.ts` (local export)

Most dashboard pages that use `cn()` define it locally within the page file rather than importing from either location.

## Redundant Toaster

`<Toaster />` from `sonner` appears in:
1. `apps/web/src/app/providers/index.tsx` (root wrapper)
2. `apps/web/src/app/dashboard/layout.tsx` (dashboard layout)

This creates two toast containers. Remove the one in the dashboard layout.

## Redundant Role/Status Types

Role and status types are defined as both Prisma enums and TypeScript string unions:
1. `packages/database/prisma/schema.prisma` — `enum Role`, `enum Status`
2. `packages/shared/src/types/index.ts` — `type UserRole = 'OWNER' | 'ADMIN' | 'MEMBER' | 'VIEWER'`, `type AnalysisStatus = 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED'`

## Landing Page Pattern

Each landing section component duplicates the same animation import pattern and CSS class structure. These could share a layout wrapper component.

## Dashboard Page Pattern

All 20 dashboard pages follow an identical structure:
- Same `'use client'` directive
- Same framer-motion import pattern
- Same card/layout structure
- All import from `@/lib/mock-data`
- All define `cn()` locally

This represents an opportunity for a shared page template or layout HOC.
