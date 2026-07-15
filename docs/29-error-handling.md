# Error Handling

## API Layer

### Global Error Handler
File: `apps/api/src/middleware/error-handler.ts`

```typescript
export function errorHandler(err: Error, _req: Request, res: Response, _next: NextFunction) {
  console.error('Unhandled error:', err)
  res.status(500).json({
    error: 'Internal server error',
    ...(process.env.NODE_ENV !== 'production' && { message: err.message }),
  })
}
```

- No custom error classes (e.g., AppError, NotFoundError)
- No structured error logging (just `console.error`)
- No error classification by status code
- Error message exposed in non-production environments

### Route-level Error Handling

Auth routes wrap each handler in try/catch, returning 400 or 500 as appropriate.

Chat, analysis, and workspace routes have **no explicit error handling** — all errors propagate to the global error handler.

### Validation Errors

The `validate` middleware returns `status 400` with field details:
```typescript
res.status(400).json({
  error: 'Validation failed',
  details: error.errors,
})
```

## Web Layer

### No Error Boundaries

- No `error.tsx` files in any route segment
- No `error.tsx` at the app root
- No `global-error.tsx`
- If a client component throws during render, the entire app crashes with Next.js default error page

### No Loading States

- TanStack Query provider exists but no queries use its `isLoading`/`isError` states
- No loading skeletons for data-dependent content
- Page components do not handle API error states (because they use mock data)
- The only loading.tsx files present were added in the previous session for dashboard sub-routes

### Not Found Handling

- No `not-found.tsx` in any route segment
- No custom 404 page
- Non-existent routes show Next.js default 404
