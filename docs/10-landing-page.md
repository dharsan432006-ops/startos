# Landing Page

File: `apps/web/src/app/landing/page.tsx`

A server component that composes 9 sections in sequence:

## Sections

| Section | Component | Type | Animations |
|---------|-----------|------|------------|
| Hero | `hero-section.tsx` | Server | CSS `animate-fade-in-up` with delays |
| Marquee | `marquee-section.tsx` | Unknown | Unknown |
| Problem/Solution | `problem-solution-section.tsx` | Server | CSS `animate-slide-in-left/right` |
| Stats | `stats-section.tsx` | Server (inferred) | Unknown |
| Features | `features-section.tsx` | Server | CSS `animate-fade-in-up` |
| Testimonials | `testimonials-section.tsx` | Server | CSS `animate-fade-in-up` with inline `style` delays |
| Pricing | `pricing-section.tsx` | Unknown (likely server) | Unknown |
| FAQ | `faq-section.tsx` | Unknown (likely server) | Unknown |
| Footer | `footer-section.tsx` | Server | CSS animations |

## Server Component Conversion

5 of 9 sections were converted from `'use client'` to server components (verified):
- `hero-section.tsx`
- `features-section.tsx`
- `testimonials-section.tsx`
- `problem-solution-section.tsx`
- `footer-section.tsx`

These use CSS `@keyframes` defined in `globals.css` instead of framer-motion:
- `animate-fade-in-up` / `animate-fade-in-up-fast`
- `animate-fade-in`
- `animate-slide-in-left` / `animate-slide-in-right`
- Delay utility classes: `animate-delay-100` through `animate-delay-1000`
- `prefers-reduced-motion: reduce` media query support

## Known Issues

- Hardcoded content throughout (feature descriptions, testimonial quotes, pricing tiers)
- Pricing section has no checkout/payment integration
- No links to actual auth pages on most CTA buttons
- "Get Started Free" button in hero has no `href` or `onClick` handler (renders as `<button>` not `<Link>`)
