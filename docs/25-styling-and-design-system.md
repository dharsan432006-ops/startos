# Styling and Design System

## Framework

Tailwind CSS v4 with PostCSS.

Location: `apps/web/src/app/globals.css`

## Design Tokens

Defined as CSS custom properties in `:root` and `.dark`:

### Colors

| Token | Light | Dark |
|-------|-------|------|
| `--background` | `#ffffff` | `#0a0a0a` |
| `--foreground` | `#0a0a0a` | `#ededed` |
| `--card` | `#ffffff` | `#111111` |
| `--card-foreground` | `#0a0a0a` | `#ededed` |
| `--primary` | `#0066FF` | `#0066FF` |
| `--primary-foreground` | `#ffffff` | `#ffffff` |
| `--secondary` | `#f5f5f5` | `#1a1a1a` |
| `--secondary-foreground` | `#0a0a0a` | `#ededed` |
| `--muted` | `#f5f5f5` | `#1a1a1a` |
| `--muted-foreground` | `#737373` | `#a3a3a3` |
| `--accent` | `#f5f5f5` | `#1a1a1a` |
| `--accent-foreground` | `#0a0a0a` | `#ededed` |
| `--destructive` | `#ef4444` | `#ef4444` |
| `--destructive-foreground` | `#fafafa` | `#fafafa` |
| `--border` | `#e5e5e5` | `#262626` |
| `--input` | `#e5e5e5` | `#262626` |
| `--ring` | `#0a0a0a` | `#d4d4d4` |
| `--radius` | `0.5rem` | `0.5rem` |
| `--chart-1` through `--chart-5` | Various blues/oranges | Same |

### Animation Keyframes (CSS, not framer-motion)

Defined in `globals.css` for server-component use:
- `fade-in-up` / `fade-in-up-fast` — translateY(10px/20px) to translateY(0) + opacity 0→1
- `fade-in` — opacity 0→1
- `slide-in-left` — translateX(-100%) to 0
- `slide-in-right` — translateX(100%) to 0
- Utility classes: `.animate-delay-100` through `.animate-delay-1000` (100ms steps)
- `@media (prefers-reduced-motion: reduce)` disables all animations

## Component Classes

- Used throughout: `bg-background text-foreground`, `bg-card text-card-foreground`, `bg-primary text-primary-foreground`
- Custom gradient: `.bg-gradient` class with linear-gradient(135deg, #0066FF, #00CCFF)
- Border radius: `rounded-lg` (0.5rem via `--radius`)

## Shadcn/ui Convention

The component library follows the shadcn/ui pattern of CSS variable-based theming with Tailwind, though it does not use the actual `shadcn/ui` CLI or packages.
