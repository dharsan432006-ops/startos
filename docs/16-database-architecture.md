# Database Architecture

## ORM

Prisma ORM with SQLite adapter (configured in `.env` but template shows PostgreSQL).

## Schema File

File: `packages/database/prisma/schema.prisma` (124 lines)

**Generator:**
```prisma
generator client {
  provider = "prisma-client-js"
}
```

**Datasource:**
```prisma
datasource db {
  provider = "sqlite"
  url      = env("DATABASE_URL")
}
```

**Deviation**: The `.env.template` file specifies a PostgreSQL URL, but the schema uses SQLite.

## Models

### User
- Fields: `id (String, cuid)`, `email (unique)`, `name`, `password`, `image`, `createdAt`, `updatedAt`
- Relations: `workspaceMembers WorkspaceMember[]`, `conversations Conversation[]`, `analyses Analysis[]`

### Workspace
- Fields: `id (String, cuid)`, `name`, `createdAt`, `updatedAt`
- Relations: `members WorkspaceMember[]`

### WorkspaceMember
- Composite key: `(userId, workspaceId)`
- Fields: `role (Role enum: OWNER, ADMIN, MEMBER, VIEWER)`, `joinedAt`
- Relations: `user User`, `workspace Workspace`

### Conversation
- Fields: `id (String, cuid)`, `title`, `createdAt`, `updatedAt`
- Relations: `user User`, `messages Message[]`, `workspace Workspace`

### Message
- Fields: `id (String, cuid)`, `role (String)`, `content (String)`, `createdAt`
- Relations: `conversation Conversation`

### Analysis
- Fields: `id (String, cuid)`, `module (String)`, `status (Status enum: PENDING, PROCESSING, COMPLETED, FAILED)`, `input (String, JSON)`, `result (String, JSON, optional)`, `error (String, optional)`, `createdAt`, `updatedAt`
- Relations: `user User`, `workspace Workspace`

## SQLite Database

Location: `packages/database/prisma/dev.db` — binary file (present, confirmed at ~20KB)

## Usage Across Codebase

| File | Import | Usage |
|------|--------|-------|
| `packages/database/src/index.ts` | `@prisma/client` | PrismaClient singleton |
| `apps/api/src/routes/auth.ts` | `@startos/database` | User queries for login/register/me |
| `apps/api/src/routes/chat.ts` | `@startos/database` | Conversation/message CRUD |
| `apps/api/src/routes/analysis.ts` | `@startos/database` | Analysis CRUD |
| `apps/api/src/routes/workspace.ts` | `@startos/database` | Workspace/WorkspaceMember queries |
| `@startos/shared` | `@startos/database` | Imports `Role` enum |

Note: No web pages import the database package directly — all data goes through mock-data.
