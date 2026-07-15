# Performance

## Bundle Size

Measured from `next build` output (inferred from config):
- No bundle analysis tool in dependencies
- No `@next/bundle-analyzer` configured
- Actual bundle sizes unknown

## Image Optimization

- `next.config.ts` allows remote images from `avatars.githubusercontent.com`, `lh3.googleusercontent.com`, `res.cloudinary.com`
- No `<Image>` component usage observed — all images appear to use `<img>` tags
- No image width/height attributes observed in page components

## Server Components

- Landing page has 5 server components (hero, features, testimonials, problem-solution, footer)
- All other pages are `'use client'` (including both auth pages and all 20 dashboard pages)
- No server actions (`"use server"`) defined anywhere
- No `generateStaticParams` or `revalidate` exports

## React Compiler

- `next.config.ts` has `experimental: { reactCompiler: true }`
- Requires React 19 (present)
- No custom React compiler plugins or configurations

## Third-Party Scripts

- No `next/script` usage
- No Google Analytics, Sentry, or other external scripts

## Animations

- Landing page: CSS `@keyframes` (no JS cost)
- Dashboard pages: `framer-motion` on every page (reduced-motion CSS `@media` query supported)
- Animation delay: Reduced from 200ms to 100ms in previous session for perceived performance

## Code Splitting

- Next.js App Router provides automatic route-level code splitting
- No dynamic imports (`next/dynamic`) used
- No `React.lazy()` calls

## Caching

- No `Cache-Control` headers set
- No Redis caching of API responses (Redis connection is attempted but never used)
- No `unstable_cache` or `react.cache` usage
- TanStack Query configured but not used for any data fetching

## Assessment

Performance optimization has not been a priority. The app will likely have large initial JS bundles (all dashboard pages are client components), no image optimization, and no data caching.
