# Feature Matrix

Status key: ✅ Working | 🟡 Partial / Mock-only | ❌ Not implemented | 🔴 Broken

## Landing & Auth

| Feature | Status | Details |
|---------|--------|---------|
| Landing page | ✅ | 9 sections, server components, CSS animations |
| User registration | 🟡 | Express API creates users; web UI simulates only |
| User login | ✅ | Express API + NextAuth credentials provider |
| OAuth (Google) | 🟡 | NextAuth config present, no credentials configured |
| OAuth (GitHub) | 🟡 | NextAuth config present, no credentials configured |
| Session management | ✅ | JWT-based, 7-day expiry |
| Dev auth bypass | ✅ | Complete mock auth system |

## Dashboard Features

| Feature | Status | Details |
|---------|--------|---------|
| Dashboard overview | 🟡 | UI complete, uses mock data |
| Analytics | 🟡 | Hand-coded charts, mock data |
| AI Chat | 🟡 | Simulated streaming, no real AI |
| ForecastIQ | 🟡 | Mock charts and metrics |
| CompIntel | 🟡 | Filterable table, mock data |
| Pitch Doctor | 🟡 | Animated score ring, mock data |
| Investor Finder | 🟡 | Search + filters, mock data |
| Market Analyzer | 🟡 | TAM/SAM/SOM bars, mock data |
| SWOT | 🟡 | 4-quadrant, mock data |
| GTM Planner | 🟡 | Tables + channels, mock data |
| Business Model | 🟡 | Revenue breakdown, mock data |
| Financial | 🟡 | Multi-year tables, mock data |
| Valuation | 🟡 | 4 methods, mock data |
| Due Diligence | 🟡 | Checklists, mock data |
| Competitor Tracker | 🟡 | Trend indicators, mock data |
| Tasks | 🟡 | Filterable table, mock data |
| Kanban | 🟡 | 4-column board, mock data |
| Calendar | 🟡 | Event cards, mock data |
| Email | 🟡 | Campaigns + inbox, mock data |
| Research Assistant | 🟡 | Cards, mock data |
| Document Generator | 🟡 | Present (no content) |
| Settings | 🟡 | 4 tabs hardcoded, mock data |

## AI/Backend Features

| Feature | Status | Details |
|---------|--------|---------|
| AI package (providers) | ✅ | OpenAI + Anthropic clients initialized |
| AI chat completion | 🟡 | Function exported, never called |
| AI analysis | 🟡 | Function exported, never called |
| 27 AI modules | ❌ | All directories empty |
| Analysis API | 🟡 | Creates PENDING records, never processes |
| Conversation API | ✅ | CRUD endpoints working |
| Workspace API | ✅ | CRUD endpoints working |
| Background jobs | ❌ | bullmq not used |
| Real-time (Socket.io) | ❌ | Server started, no client, no events |

## Quality Infrastructure

| Feature | Status | Details |
|---------|--------|---------|
| Unit tests | ❌ | No test files anywhere |
| Integration tests | ❌ | None |
| E2E tests | ❌ | None |
| CI pipeline | ✅ | Build + lint on push to main |
| Docker | 🟡 | Compose file (PG + Redis + API), API Dockerfile broken |
| Error boundaries | ❌ | None |
| Loading states | 🟡 | Present for dashboard but no data fetching |
| Bundle analysis | ❌ | Not configured |
| Security audit | ❌ | Not configured |
