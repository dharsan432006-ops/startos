# Dashboard Layout and Navigation

## Layout Structure

File: `apps/web/src/app/dashboard/layout.tsx`

```
<div class="flex min-h-screen bg-background">
  <Sidebar />        ← apps/web/src/components/dashboard/sidebar.tsx
  <div class="flex-1">
    <TopNav />       ← apps/web/src/components/dashboard/top-nav.tsx
    <main>
      {children}     ← Page content
    </main>
  </div>
  <Toaster />        ← sonner (duplicate — also in Providers)
</div>
```

**Note**: `<Toaster />` appears both in the root `Providers` (via `providers/index.tsx`) and in the dashboard layout. This creates duplicate toast containers.

## Sidebar

File: `apps/web/src/components/dashboard/sidebar.tsx` (325 lines)

- `'use client'` component
- Collapsible (248px expanded / 68px collapsed) with animated width transition
- Uses framer-motion (`motion`, `AnimatePresence`)
- Uses `@radix-ui/react-tooltip` for collapsed mode tooltips
- **Nav sections** (hardcoded inline):
  - Overview: Dashboard, AI Chat, Analytics
  - AI Modules: ForecastIQ through Due Diligence (all with "AI" badge)
  - Productivity: Tasks, Kanban, Calendar, Email
- **Bottom section**: Settings link, theme toggle (Sun/Moon SVGs), notification bell, user avatar "AT" (hardcoded "Alex Turner", "Free Plan")
- Collapse toggle button at bottom
- **Active indicator**: Animated `motion.div` with `layoutId="activeIndicator"` for smooth transitions
- Missing nav items: competitor-tracker, research-assistant, document-generator, settings (only shown when expanded as bottom item)

## Top Navigation

File: `apps/web/src/components/dashboard/top-nav.tsx` (238 lines)

- `'use client'` component
- Sticky header with backdrop blur
- Breadcrumb mapping from pathname (22 entries hardcoded in `breadcrumbMap`)
- Search button (opens Cmd+K style popover) with hardcoded `quickActions`
- Notification bell with dropdown (3 hardcoded mock notifications)
- User avatar dropdown ("Alex Turner", "alex@startos.ai") with Settings and Sign out options
- Uses framer-motion and `@radix-ui/react-dropdown-menu`

## Command Palette

File: `apps/web/src/components/dashboard/command-palette.tsx` (147 lines)

- `'use client'` component
- Opens with `Cmd+K` / `Ctrl+K`
- Overlay with backdrop blur
- Search input filters hardcoded `allCommands` (Navigation + AI Tools categories)
- Keyboard navigation: Arrow keys, Enter to select, Escape to close
- Uses framer-motion (`AnimatePresence`, `motion`)
- **Not integrated** into the top-nav or layout — must be manually imported to use

## Missing Navigation Items

The sidebar does not include links to:
- Competitor Tracker (`/dashboard/competitor-tracker`)
- Research Assistant (`/dashboard/research-assistant`)
- Document Generator (`/dashboard/document-generator`)

These pages exist but are not navigable from the sidebar.
