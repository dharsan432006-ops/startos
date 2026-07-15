# State Management

## Current State

There is **no client-side state management library** in the project.

Dependencies checked and not present:
- Redux / Redux Toolkit: not in any `package.json`
- Zustand: not in any `package.json`
- Jotai: not in any `package.json`
- Recoil: not in any `package.json`
- MobX: not in any `package.json`
- Valtio: not in any `package.json`

## TanStack Query (React Query)

File: `apps/web/src/app/providers/query-provider.tsx`

- Configured with `@tanstack/react-query` v5
- Provider is wrapped at the app root
- **No queries or mutations are defined** anywhere in the web frontend
- `QueryClient` is created with default options and never customized

## React Context

The only context provider used (besides TanStack) is the ThemeProvider:
- File: `apps/web/src/app/providers/theme-provider.tsx`
- Uses `next-themes` library
- Provides `{ theme, setTheme }` context

## Implications

- All dashboard pages are stateless — they read mock data and render
- No optimistic updates, no loading states, no caching layer
- No reactive state for user interactions
- Search filters on investor-finder and similar pages reset on re-render
- Command palette's search state is local to the component
