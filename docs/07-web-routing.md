# Web Routing

## Middleware Protection

File: `apps/web/src/middleware.ts`

- Reads session cookie using `jose.jwtDecrypt` instead of the full NextAuth handler
- With auth disabled (`NEXT_PUBLIC_DISABLE_AUTH=true` and not production): attaches mock user to all requests, redirects `/login` and `/register` to `/dashboard`
- With auth enabled: redirects unauthenticated users from `/dashboard/*` to `/login`, redirects authenticated users from `/login`/`/register` to `/dashboard`
- Matcher: `/((?!api|_next/static|_next/image|favicon.ico|landing).*)` — landing page is public

## Route Map

| Route | File | Type | Auth Required | Status |
|-------|------|------|---------------|--------|
| `/` | `src/app/page.tsx` | Server | No | Redirects to `/landing` |
| `/landing` | `src/app/landing/page.tsx` | Server | No | Working |
| `/login` | `src/app/login/page.tsx` | Client | No | Working (UI) |
| `/register` | `src/app/register/page.tsx` | Client | No | Working (UI, no API call) |
| `/dashboard` | `src/app/dashboard/page.tsx` | Client | Yes | Working (mock data) |
| `/dashboard/analytics` | Client | Yes | Working (mock data) |
| `/dashboard/chat` | Client | Yes | Working (simulated AI) |
| `/dashboard/forecast-iq` | Client | Yes | Working (mock data) |
| `/dashboard/comp-intel` | Client | Yes | Working (mock data) |
| `/dashboard/pitch-doctor` | Client | Yes | Working (mock data) |
| `/dashboard/investor-finder` | Client | Yes | Working (mock data, filterable) |
| `/dashboard/market-analyzer` | Client | Yes | Working (mock data) |
| `/dashboard/swot` | Client | Yes | Working (mock data) |
| `/dashboard/gtm` | Client | Yes | Working (mock data) |
| `/dashboard/business-model` | Client | Yes | Working (mock data) |
| `/dashboard/financial` | Client | Yes | Working (mock data) |
| `/dashboard/valuation` | Client | Yes | Working (mock data) |
| `/dashboard/due-diligence` | Client | Yes | Working (mock data) |
| `/dashboard/competitor-tracker` | Client | Yes | Working (mock data) |
| `/dashboard/tasks` | Client | Yes | Working (mock data) |
| `/dashboard/kanban` | Client | Yes | Working (mock data) |
| `/dashboard/calendar` | Client | Yes | Working (mock data) |
| `/dashboard/email` | Client | Yes | Working (mock data) |
| `/dashboard/research-assistant` | Client | Yes | Working (mock data) |
| `/dashboard/document-generator` | Client | Yes | Working (mock data) |
| `/dashboard/settings` | Client | Yes | Working (mock data) |

**Key Observation**: All 20 dashboard pages are `'use client'`, use `framer-motion` for animations, and import data from `@/lib/mock-data`. None make real API calls.
