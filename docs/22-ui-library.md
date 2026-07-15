# UI Library

## Overview

`packages/ui/` — shared React component library using shadcn/ui conventions.

Location: `packages/ui/src/`

## Components

| Component | File | Type | Dependencies |
|-----------|------|------|-------------|
| Badge | `badge.tsx` | `div` with variants | class-variance-authority |
| Button | `button.tsx` | `button` or Link via asChild | class-variance-authority, @radix-ui/react-slot |
| Card | `card.tsx` | Composed (Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter) | class-variance-authority |
| Input | `input.tsx` | Native `input` | — |
| KpiCard | `kpi-card.tsx` | KPI metric card with icon, value, label, trend indicator, animation | framer-motion, @startos/shared (for Trend type), cn utility |
| Label | `label.tsx` | Wraps `@radix-ui/react-label` | @radix-ui/react-label |
| Select | `select.tsx` | Wraps `@radix-ui/react-select` | @radix-ui/react-select, @radix-ui/react-icons |
| Separator | `separator.tsx` | Wraps `@radix-ui/react-separator` | @radix-ui/react-separator |
| Switch | `switch.tsx` | Wraps `@radix-ui/react-switch` | @radix-ui/react-switch |
| Table | `table.tsx` | Composed (Table, TableHeader, TableBody, TableRow, TableHead, TableCell) | — |
| Tabs | `tabs.tsx` | Wraps `@radix-ui/react-tabs` | @radix-ui/react-tabs |
| Textarea | `textarea.tsx` | Native `textarea` | — |
| Toast | `toast.tsx` | Empty file (3 lines, re-exports nothing) | — |

## KpiCard Detail

File: `packages/ui/src/kpi-card.tsx` (111 lines)

- Props: `icon: ReactNode`, `label: string`, `value: string`, `trend?: { value: number; isPositive: boolean; label: string }`, `index?: number`
- Animated entrance via framer-motion (`motion.div` with stagger based on `index`)
- Trend indicator: green arrow up / red arrow down with percentage
- `'use client'` (required for framer-motion)
- Import Trend type from `@startos/shared`

## Toast Component

`packages/ui/src/toast.tsx` is essentially empty — contains only:
```typescript
// Toast
// Empty
```

This means the only toast functionality comes from `sonner` (used directly in the web app).

## Styling

- All components use `cn()` utility (`clsx` + `tailwind-merge`)
- Import `./styles.css` for global style injection
- Built with TypeScript, declared as ESM

## Package Configuration

- `package.json`: name `@startos/ui`, main `./src/index.ts`, module `./src/index.ts`, types `./src/index.ts`, `sideEffects: false`
- `tsconfig.json`: JSX react-jsx, path alias `@ui/*`
