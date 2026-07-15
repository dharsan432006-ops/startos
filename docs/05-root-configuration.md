# Root Configuration

## `package.json` — Root workspace

- Location: `/package.json`
- Managed by Turborepo
- Dev dependencies: `turbo ^2.4.0`, `prettier ^3.4.0`, `prettier-plugin-tailwindcss ^0.6.0`, `typescript ^5.7.0`
- Engine requirement: Node >=20.0.0
- Package manager: pnpm@11.10.0

## `turbo.json` — Turborepo Pipeline

- Location: `/turbo.json`
- `dev`: no cache, persistent
- `build`: depends on `^build`, outputs `./next/**` and `dist/**`
- `lint`/`typecheck`: no special config
- `clean`: no cache
- Global deps: `**/.env.*local`

## `tsconfig.json` — Base TypeScript Config

- Location: `/tsconfig.json`
- Target: ES2022
- Module: ESNext with bundler resolution
- Strict mode with `noUncheckedIndexedAccess`, `noUnusedLocals`, `noUnusedParameters`
- JSX: preserve (delegated to Next.js)
- Declaration + declarationMap + sourceMap enabled

## `.env.example` — Environment Template

- Location: `/.env.example`
- 38 lines covering: database, redis, auth, AI providers, storage, monitoring, app URLs
- **Deviation**: PostgreSQL URL in template (`postgresql://startos:startos@localhost:5432/startos`) but actual schema uses SQLite

## `.prettierrc`

- No semicolons, single quotes, trailing commas, 100 char width, 2-space tabs
- Uses `prettier-plugin-tailwindcss`

## `.gitignore`

- Node_modules, dist, .next, tsbuildinfo, .env files, logs, .DS_Store, coverage, .turbo
