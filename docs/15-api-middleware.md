# API Middleware

## Authentication Middleware

File: `apps/api/src/middleware/auth.ts`

```typescript
export function authenticate(req: AuthRequest, res: Response, next: NextFunction)
```

- Extracts Bearer token from Authorization header
- Verifies with `jsonwebtoken` using `AUTH_SECRET` env var (falls back to `'secret'`)
- Sets `req.userId` and `req.workspaceId` from decoded token
- Returns 401 if token missing or invalid

## Validation Middleware

File: `apps/api/src/middleware/validate.ts`

```typescript
export function validate(schema: ZodSchema)
```

- Parses `req.body` against provided Zod schema
- Returns 400 with field-level error details on validation failure
- Passes to next middleware on success

## Error Handler

File: `apps/api/src/middleware/error-handler.ts`

```typescript
export function errorHandler(err: Error, _req, res, _next)
```

- Logs error to console
- Returns 500 with generic message
- Includes error message in development mode only

## Rate Limiter (inline in `index.ts`)

```typescript
const limiter = rateLimit({
  windowMs: 60_000,  // 1 minute
  max: 100,           // 100 requests per minute
  standardHeaders: true,
  legacyHeaders: false,
})
```

Applied globally to all routes.
