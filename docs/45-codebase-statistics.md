# Codebase Statistics

## File Counts (source files only)

| Directory | Files | Lines (approx) |
|-----------|-------|----------------|
| Root config | 8 | ~300 |
| `apps/web/src/app/` | 24 pages/layouts | ~4,800 |
| `apps/web/src/components/` | 12 components | ~1,800 |
| `apps/web/src/providers/` | 3 providers | ~100 |
| `apps/web/src/lib/` | 3 utility files | ~750 |
| `apps/web/middleware.ts` | 1 middleware | ~60 |
| `apps/web/globals.css` | 1 stylesheet | ~200 |
| `apps/api/src/` | 7 source files | ~400 |
| `packages/ai/` | 5 source files | ~100 |
| `packages/database/` | 3 source files + 1 schema | ~200 |
| `packages/shared/` | 4 source files | ~50 |
| `packages/ui/` | 14 source files | ~600 |
| Config files | ~20 (json, ts, yml) | ~300 |
| **Total** | **~105 source files** | **~9,600** |

## Empty Directories

| Directory Path | Count |
|----------------|-------|
| `apps/api/src/ai/*` | 27 empty subdirectories |
| `apps/api/src/controllers/` | 1 |
| `apps/api/src/services/` | 1 |
| `apps/api/src/jobs/` | 1 |
| `apps/api/src/utils/` | 1 |
| `apps/api/src/websocket/` | 1 |
| `apps/web/src/components/ai/` | 1 |
| `apps/web/src/components/charts/` | 1 |
| `apps/web/src/components/chat/` | 1 |
| `apps/web/src/components/shared/` | 1 |
| `apps/web/src/components/ui/` | 1 |
| `apps/web/src/lib/api/` | 1 |
| `apps/web/src/lib/hooks/` | 1 |
| `apps/web/src/lib/store/` | 1 |
| `apps/web/src/lib/types/` | 1 |
| **Total empty dirs** | **40** |

## Tech Ratio

| Category | Lines | Percentage |
|----------|-------|------------|
| TypeScript/TSX | ~8,200 | 85% |
| CSS | ~200 | 2% |
| Config (JSON/YAML) | ~800 | 8% |
| Docker/SQL | ~400 | 5% |

## Dependencies Summary

| Package | Dependencies | Dev Dependencies |
|---------|-------------|-----------------|
| Root | 0 | 4 |
| `apps/web` | 36 | 27 |
| `apps/api` | 37 | 17 |
| `packages/ui` | 14 | 10 |
| `packages/ai` | 2 | 6 |
| `packages/database` | 2 | 8 |
| `packages/shared` | 3 | 5 |

**Total: 93 unique dependencies across workspace** (many shared)
