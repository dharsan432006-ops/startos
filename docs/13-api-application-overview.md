# API Application Overview

## Framework

Express.js with TypeScript, compiled via `tsc`.

Location: `apps/api/`

## Entry Point

File: `apps/api/src/index.ts`

Initialization order:
1. Load `dotenv/config`
2. Create Express app + HTTP server
3. Attempt Redis connection (try/caught — failure is silently ignored)
4. Create Socket.io server with CORS from `NEXT_PUBLIC_APP_URL`
5. Apply middleware: `helmet()`, `cors()`, `compression()`, `morgan('dev')`, `express.json(10mb)`, `express.urlencoded`, rate limiter (100 req/min)
6. Mount routes under `/api`
7. Health check at `GET /api/health`
8. Error handler
9. Socket.io connection handler (logs + `join-workspace` event)
10. Listen on PORT (default 4000)
11. Graceful shutdown on SIGTERM

## Middleware Stack

```
helmet()
cors({ origin: process.env.NEXT_PUBLIC_APP_URL })
compression()
morgan('dev')
express.json({ limit: '10mb' })
express.urlencoded({ extended: true })
rateLimit({ windowMs: 60000, max: 100 })
│
└── /api
    ├── /auth    → authRouter
    ├── /chat    → chatRouter (authenticate)
    ├── /analyze → analysisRouter (authenticate)
    └── /workspace → workspaceRouter (authenticate)
│
GET /api/health
│
errorHandler()
```

## Unused Dependencies

The following are in `apps/api/package.json` but **not used** in any source file:
- `bullmq` — job queue dependency (no imports)
- `mammoth` — docx parsing (no imports)
- `multer` — file uploads (no route uses it)
- `nodemailer` — email (no imports)
- `pdf-parse` — PDF parsing (no imports)
- `qrcode` — QR code generation (no imports)
- `sharp` — image processing (no imports)
- `speakeasy` — 2FA (no imports)
- `swagger-jsdoc` / `swagger-ui-express` — API docs (no imports)

## Empty Infrastructure Directories

All directories under `src/` except `middleware/` and `routes/` are empty:
- `src/ai/` — 27 AI module subdirectories (all empty)
- `src/controllers/` — no files
- `src/services/` — no files
- `src/jobs/` — no files
- `src/utils/` — no files
- `src/websocket/` — no files
