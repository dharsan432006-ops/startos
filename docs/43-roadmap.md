# Roadmap

## Current State

This is an early-stage startup SaaS boilerplate with a complete UI and minimal backend. All 20+ dashboard pages are designed and built with mock data. The API and AI backend are partially implemented.

## Immediate Priority (next steps)

1. **Replace mock data with API calls** — Connect dashboard pages to real API endpoints using TanStack Query
2. **Implement AI modules** — Start with 1-2 high-value modules (e.g., ForecastIQ, SWOT) to establish the AI service pattern
3. **Add test infrastructure** — Set up Vitest + React Testing Library, write tests for shared packages
4. **Fix critical security issues** — Remove the `'secret'` JWT fallback, add CSRF protection
5. **Implement background workers** — Use bullmq to process analysis queue

## Short-term

6. **Add error boundaries** — `error.tsx` and `not-found.tsx` at all route levels
7. **Add loading states** — Loading skeletons for pages and data-dependent content
8. **Integrate real database** — PostgreSQL-ready configurations, migrations
9. **Add real-time features** — Connect Socket.io client, emit events from API routes
10. **Implement auth flows** — Password reset, email verification, OAuth setup

## Medium-term

11. **File upload support** — Document upload, profile images, pitch deck attachments
12. **API documentation** — OpenAPI/Swagger specs
13. **Two-factor authentication**
14. **Email notifications** — Welcome emails, analysis complete notifications
15. **Analytics integration** — PostHog or Plausible

## Long-term

16. **Production deployment** — Docker optimization, CI/CD for deployment
17. **Bundle optimization** — Reduce client bundle size
18. **Internationalization** — Multi-language support
19. **Performance monitoring** — Sentry, Lighthouse CI
20. **Full test coverage** — Unit, integration, E2E tests
