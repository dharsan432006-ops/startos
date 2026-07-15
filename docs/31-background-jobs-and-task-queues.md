# Background Jobs and Task Queues

## Dependency

`bullmq` (^5.42.0) is listed in `apps/api/package.json` but **not imported anywhere** in the codebase.

## Intended Architecture (from module naming)

The empty directories in `apps/api/src/` suggest:
- `src/jobs/` — job definitions
- `src/services/` — service layer

The `Analysis` model has a `status` field (`PENDING → PROCESSING → COMPLETED / FAILED`), and the analysis route creates records with `PENDING` status. This implies a worker should be processing them in the background.

## Current Behavior

When `POST /api/analyze/:module` is called:
1. A new `Analysis` record is created with `status: 'PENDING'`
2. No worker picks up the job
3. The analysis remains `PENDING` forever
4. `GET /api/analyze/:id` returns `status: 'PENDING'` with no result

## Redis

```typescript
const redis = new Redis(process.env.REDIS_URL || 'redis://localhost:6379')
```

Redis connection is attempted at startup but the result is **stored in an unused variable**. Connection failure is caught and silently ignored:
```typescript
try {
  redis = new Redis(...)
} catch (error) {
  console.warn('Redis connection failed:', error)
}
```

## Summary

The background job infrastructure is not implemented. bullmq and Redis are initialized (or attempted) but never used for actual queue processing.
