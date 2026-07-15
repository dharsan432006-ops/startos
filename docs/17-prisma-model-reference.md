# Prisma Model Reference

Full schema from `packages/database/prisma/schema.prisma`.

```
enum Role {
  OWNER
  ADMIN
  MEMBER
  VIEWER
}

enum Status {
  PENDING
  PROCESSING
  COMPLETED
  FAILED
}

model User {
  id        String   @id @default(cuid())
  email     String   @unique
  name      String
  password  String
  image     String?
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  workspaceMembers WorkspaceMember[]
  conversations    Conversation[]
  analyses         Analysis[]
}

model Workspace {
  id        String   @id @default(cuid())
  name      String
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  members         WorkspaceMember[]
  conversations   Conversation[]
  analyses        Analysis[]
}

model WorkspaceMember {
  userId      String
  workspaceId String
  role        Role     @default(MEMBER)
  joinedAt    DateTime @default(now())

  user      User      @relation(fields: [userId], references: [id])
  workspace Workspace @relation(fields: [workspaceId], references: [id])

  @@id([userId, workspaceId])
}

model Conversation {
  id        String   @id @default(cuid())
  title     String
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  userId      String
  user        User      @relation(fields: [userId], references: [id])
  workspaceId String
  workspace   Workspace @relation(fields: [workspaceId], references: [id])
  messages    Message[]
}

model Message {
  id             String   @id @default(cuid())
  role           String
  content        String
  createdAt      DateTime @default(now())

  conversationId String
  conversation   Conversation @relation(fields: [conversationId], references: [id], onDelete: Cascade)
}

model Analysis {
  id          String   @id @default(cuid())
  module      String
  status      Status   @default(PENDING)
  input       String
  result      String?
  error       String?
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  userId      String
  user        User     @relation(fields: [userId], references: [id])
  workspaceId String
  workspace   Workspace @relation(fields: [workspaceId], references: [id])
}
```

## Key Observations

- No indexes beyond the implicit PK unique index and the composite PK on WorkspaceMember
- No cascading deletes except Message on Conversation deletion
- No `onDelete` specified for Conversation, Analysis, or WorkspaceMember — orphaned records will cause FK constraint violations
- `Analysis.input` and `Analysis.result` are stored as JSON strings (no `Json` field type — SQLite limitation)
