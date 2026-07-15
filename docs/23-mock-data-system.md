# Mock Data System

## Overview

File: `apps/web/src/lib/mock-data.ts` (598 lines)

All 20 dashboard pages import from `@/lib/mock-data`. There is no real API consumption in the web frontend.

## Data Categories

| Export | Type | Pages Consuming |
|--------|------|-----------------|
| `dashboardStats` | `{ totalRevenue, activeUsers, growthRate, ... }` + 4 KPI cards | Dashboard |
| `recentActivity` | Array of `{ id, user, action, target, timestamp }` | Dashboard |
| `revenueChartData` | Array of `{ month, revenue, expenses, profit }` (12 months) | Dashboard, Analytics, ForecastIQ |
| `userGrowthData` | Array of `{ month, users, sessions }` (6 months) | Dashboard, Analytics |
| `tasks` | Array of `{ id, title, priority, status, assignee, dueDate }` | Dashboard, Tasks |
| `calendarEvents` | Array of `{ id, title, date, time, type }` | Dashboard, Calendar |
| `competitors` | Array of `{ id, name, marketShare, growth, ... }` | Dashboard, CompIntel |
| `investors` | Array of `{ id, name, type, focus, stage, ... }` | Dashboard, Investor Finder |
| `notifications` | Array of `{ id, title, message, type, read }` | Dashboard, TopNav |
| `pitchDecks` | Array of `{ id, name, score, category, ... }` | Pitch Doctor |
| `marketData` | `{ tam, sam, som, segments, trends, ... }` | Market Analyzer |
| `swotData` | `{ strengths, weaknesses, opportunities, threats }` | SWOT |
| `gtmData` | `{ targetMarkets, channels, timeline, budget, kpis }` | GTM |
| `businessModelData` | `{ revenueStreams, costStructure, unitEconomics, ... }` | Business Model |
| `financialData` | Array of `{ year, revenue, cogs, grossProfit, ... }` | Financial |
| `valuationData` | `{ dcf, comparable, precedent, assetBased }` | Valuation |
| `dueDiligenceData` | `{ legal, financial, operational, technical }` | Due Diligence |
| `competitorTrackerData` | Array of `{ name, marketCap, ... }` | Competitor Tracker |
| `kanbanData` | `{ todo, inProgress, review, done }` | Kanban |
| `emailCampaigns` / `emailInbox` | Email campaign + inbox items | Email |
| `researchTopics` | Array of research topics | Research Assistant |
| `billingData` / `teamMembers` / `apiKeys` / `notificationsSettings` | Settings page data | Settings |

## Assessment

- All data is statically defined — no API fetching, no data fetching hooks, no loading/error states
- Data shapes are consistent with the Prisma schema structure
- IDs are hardcoded strings (e.g., `'1'`, `'2'`)
- All date strings are in ISO format
- Mock data enables full UI development without a running backend
- **Risk**: Mock data staleness — no automated sync between mock data and real API response shapes
