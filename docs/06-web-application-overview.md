# Web Application Overview

## Framework

Next.js 15 with App Router, React 19.

Location: `apps/web/`

## Configuration (`next.config.ts`)

- Image remote patterns: GitHub avatars, Google avatars, Cloudinary
- Experimental: `reactCompiler: true` (React 19 compiler)
- ESLint: `ignoreDuringBuilds: true`
- Server external packages: `@startos/database`, `jose`
- Transpile packages: `@startos/ui`, `@startos/shared`

## Entry Point

`src/app/layout.tsx` — Root layout:
- Sets `<html lang="en" suppressHydrationWarning className="dark">`
- Inline `<script>` reads `localStorage.getItem('theme')` before first paint to prevent theme flash
- Wraps children in `<Providers>` (ThemeProvider → QueryProvider → Toaster)
- Metadata includes title, description, keywords, OpenGraph

## Home Page (`src/app/page.tsx`)

Redirects to `/landing` via `redirect()`.

## Route Groups

```
app/
├── (auth)/       # Auth pages (login, register)
├── (dashboard)/  # Dashboard pages (all /dashboard/* routes)
├── (landing)/    # Landing page
├── api/auth/     # NextAuth API routes
└── landing/      # Landing page route (actual)
```

## Provider Hierarchy

```
<html>
  <body>
    <Providers>                    ← providers/index.tsx
      <ThemeProvider>              ← theme-provider.tsx (dark/light context)
        <QueryProvider>            ← query-provider.tsx (TanStack Query)
          {children}
          <Toaster />              ← sonner toast component
        </QueryProvider>
      </ThemeProvider>
    </Providers>
  </body>
</html>
```

## Build Output

- Build via `next build`
- Output: `.next/` directory
- Middleware: `src/middleware.ts` runs on all routes except `/api`, `/_next/static`, `/_next/image`, `/favicon.ico`, `/landing`
