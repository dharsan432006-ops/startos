# Glossary

| Term | Definition |
|------|------------|
| **AI Module** | One of 27 planned AI-powered analysis features (e.g., Pitch Doctor, ForecastIQ). Each has a frontend page and an empty backend directory. |
| **Analysis** | A database record representing a completed or pending AI analysis. Created at `POST /api/analyze/:module` but never processed. |
| **Auth Bypass** | Development mode that skips authentication by setting `NEXT_PUBLIC_DISABLE_AUTH=true`. Serves mock user "Alex Turner" to all routes. |
| **KpiCard** | Animated metric display component from `@startos/ui`. Shows icon, value, label, and trend indicator. |
| **Mock Data** | Static TypeScript data objects in `apps/web/src/lib/mock-data.ts` that simulate API responses. Used by all dashboard pages. |
| **Pitch Doctor** | AI module for analyzing pitch decks. Has a complete UI with animated score rings and mock data. |
| **ForecastIQ** | AI module for revenue forecasting. Charts and metrics displayed with mock data. |
| **CompIntel** | AI module for competitive intelligence. Filterable table of competitors. |
| **Investor Finder** | AI module for matching with investors. Filterable list with match scores. |
| **Market Analyzer** | AI module for market sizing. Shows TAM, SAM, SOM. |
| **Due Diligence** | AI module for due diligence checklists across legal, financial, operational, and technical categories. |
| **Command Palette** | A `Cmd+K` search overlay component in the dashboard. Exists but not integrated into the layout. |
| **Workspace** | A shared collaboration space with members. Users can belong to multiple workspaces with different roles (OWNER, ADMIN, MEMBER, VIEWER). |
| **Mock Session** | Development-only session object that bypasses real authentication. Returns user "Alex Turner" with role OWNER. |
| **Turborepo** | Monorepo orchestration tool used for running tasks across packages in parallel. |
| **Sonner** | Lightweight toast notification library used for user-facing notifications. |
| **Framer Motion** | Animation library used throughout dashboard pages for entry animations and transitions. |
| **CSS Animations** | `@keyframes`-based animations in `globals.css` for server component landing page sections. |
