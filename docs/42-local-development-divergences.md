# Local Development Divergences

This document captures differences between the local development environment and what a production or fresh environment would encounter.

## Current Environment

| Aspect | Local | Expected Production |
|--------|-------|-------------------|
| OS | Windows (PowerShell) | Linux (container) |
| Package manager | pnpm 11.10.0 | pnpm 11.10.0 |
| Node version | >=20.0.0 | >=20.0.0 (alpine) |
| Docker | Unavailable (daemon not running) | Should be available |
| Database | SQLite (dev.db present) | PostgreSQL (via Docker) |
| Redis | Not running | Should be running via Docker |
| Auth | Disabled by default (`NEXT_PUBLIC_DISABLE_AUTH=true`) | Enabled |
| Git | Not a git repository | Should have git history |

## Auth State

The `NEXT_PUBLIC_DISABLE_AUTH` flag is set, which means:
- All dashboard routes are accessible without login
- Mock user data is served
- Login/register pages redirect to dashboard
- The Express API auth endpoints work but are never called by the frontend

## Database

- SQLite database exists at `packages/database/prisma/dev.db` (~20KB)
- PostgreSQL would be used in production
- Prisma schema uses SQLite adapter; would need migration path to PostgreSQL

## Docker

The Docker Compose environment (PostgreSQL + Redis + API) cannot be started because Docker is not available on this host. The API Dockerfile (which uses `npm ci` instead of `pnpm`) would not work anyway.

## Environment Variables

`.env` files are gitignored. The `.env.example` file specifies PostgreSQL but Prisma uses SQLite. A local `.env` may have different values than what's documented.
