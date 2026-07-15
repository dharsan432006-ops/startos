# Seed Data

File: `packages/database/src/seed.ts`

## Dependencies

- `@prisma/client` — for PrismaClient
- `bcryptjs` — for password hashing
- `@startos/shared` — for `Role` enum

## Seed Behavior

The script creates:
1. **Workspace**: "StartOS Demo Workspace"
2. **Users** (5):
   - Alex Turner (alex@startos.ai) — OWNER of workspace
   - Sarah Chen (sarah@startos.ai) — ADMIN
   - Mike Johnson (mike@startos.ai) — MEMBER
   - Emily Brown (emily@startos.ai) — MEMBER
   - David Wilson (david@startos.ai) — VIEWER
3. **Conversations + Messages** (1 per user):
   - Alex: "Q4 2025 Strategy" (5 messages — documents upload, revenue analysis, KPI requests)
   - Sarah: "Market Expansion Plans" (3 messages — competitor identification)
   - Mike: "Product Launch Timeline" (3 messages — timeline creation)
   - Emily: "Funding Round Prep" (3 messages — pitch deck help)
   - David: "Onboarding Questions" (3 messages — user management)
4. **Analyses** (1 per user):
   - Each creates an analysis with module name matching the user's focus + `input: { query: "..." }`, status `COMPLETED`, mock result

Total: 5 users, 1 workspace, 5 conversations, 17 messages, 5 analyses.

## Usage

```json
// package.json script — inferred, not explicitly defined
// pnpm --filter @startos/database exec ts-node src/seed.ts
```

Not integrated into any build/dev pipeline script. Must be run manually.
