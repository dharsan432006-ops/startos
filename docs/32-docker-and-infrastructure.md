# Docker and Infrastructure

## Docker Setup

Location: `docker/`

### `docker-compose.yml`
Services defined but **never used** (verified — no `docker compose` commands in any package.json scripts):
- `postgres`: PostgreSQL 16 (port 5432, PG16 image)
- `redis`: Redis 7-alpine (port 6379)
- `api`: Builds from `apps/api/Dockerfile`, port 4000

### `apps/api/Dockerfile`
```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
EXPOSE 4000
CMD ["node", "dist/index.js"]
```

- `npm ci` instead of `pnpm install` — incompatible with pnpm workspace
- Copies everything (no `.dockerignore`)
- No multistage build
- No TypeScript compilation step (expects pre-built `dist/`)
- Not usable as-is in the pnpm monorepo

### `.dockerignore`
Not present in repository root.

## CI/CD

File: `.github/workflows/ci.yml`

Single workflow:
- Triggers on push/PR to main
- Runs on ubuntu-latest
- Steps: checkout → setup Node 20 → install pnpm → `pnpm install` → `pnpm run build` → `pnpm run lint`

Cleanup step: `pnpm run clean` deletes all `dist/`, `.next/`, and `node_modules/` directories.

## Assessment

- The Docker Compose file references a PostgreSQL service but the Prisma schema uses SQLite
- The API Dockerfile is incompatible with the pnpm monorepo structure
- CI builds and lints but does not run tests (no tests exist)
- No deployment configuration (no Dockerfile for the web app, no Helm charts, no Terraform, no deploy scripts)
