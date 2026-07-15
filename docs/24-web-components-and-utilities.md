# Web Components and Utilities

## Components

Location: `apps/web/src/components/`

### Dashboard Components

| File | Purpose |
|------|---------|
| `sidebar.tsx` | Sidebar navigation (325 lines) |
| `top-nav.tsx` | Top navigation bar (238 lines) |
| `command-palette.tsx` | Cmd+K search (147 lines, not integrated) |

### Landing Page Components

| File | Type | Purpose |
|------|------|---------|
| `hero-section.tsx` | Server | Hero with CTA, animated fade-in-up |
| `marquee-section.tsx` | Unknown | Logo/showcase marquee |
| `problem-solution-section.tsx` | Server | Problem/solution side-by-side |
| `stats-section.tsx` | Unknown | Statistics showcase |
| `features-section.tsx` | Server | Feature cards grid |
| `testimonials-section.tsx` | Server | Quote/testimonial cards |
| `pricing-section.tsx` | Unknown | Pricing tier cards |
| `faq-section.tsx` | Unknown | Accordion-style FAQ |
| `footer-section.tsx` | Server | Footer with links |

## Providers

| File | Type | Purpose |
|------|------|---------|
| `theme-provider.tsx` | Client | Dark/light mode context |
| `query-provider.tsx` | Client | TanStack Query provider (empty — no queries configured) |

## Utility Files

| File | Purpose |
|------|---------|
| `lib/auth.ts` | NextAuth v5 client config + mock auth for dev |
| `lib/dev-auth.ts` | Auth bypass configuration |
| `lib/mock-data.ts` | All dashboard mock data |
| `lib/utils.ts` | `cn()` utility (clsx + tailwind-merge) |
| `lib/middleware.ts` | Not present despite being imported in middleware.ts? Actually middleware.ts is at `src/middleware.ts` — above `src/app/` |

## Empty Directories

All intended to hold components but currently have no files:
- `components/ai/` — AI-specific UI components
- `components/charts/` — Chart components
- `components/chat/` — Chat UI
- `components/shared/` — Shared web components
- `components/ui/` — Web-specific UI components (UI library is in `@startos/ui` instead)
- `lib/api/` — API client utilities
- `lib/hooks/` — Custom React hooks
- `lib/store/` — State management (no zustand/redux in deps)
- `lib/types/` — TypeScript type definitions
