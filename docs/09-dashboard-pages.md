# Dashboard Pages

All 20 dashboard pages share these characteristics:
- `'use client'` directive
- Use `framer-motion` for entry animations
- Import data exclusively from `@/lib/mock-data`
- No real API calls
- Use components from `@startos/ui` (Card, KpiCard, Badge, Button, etc.)
- Contain a local `cn()` utility function

## Page Inventory

| Page | Route | Key Mock Data Used | Special Features |
|------|-------|-------------------|------------------|
| Dashboard | `/dashboard` | `dashboardStats`, `recentActivity`, `revenueChartData`, `userGrowthData`, `tasks`, `calendarEvents`, `investors`, `competitors`, `notifications` | 6 widget sections (Revenue, AI Insights, Tasks, Calendar, Investors, Competitors, Activity) |
| Analytics | `/dashboard/analytics` | `revenueChartData`, `userGrowthData` | Metrics table with 8 rows, search input, bar charts |
| AI Chat | `/dashboard/chat` | None (inline hardcoded) | Simulated streaming AI responses, conversation sidebar, suggested prompts |
| ForecastIQ | `/dashboard/forecast-iq` | `revenueChartData`, `burnRateData`, `userGrowthData` | 3 charts + forecast summary cards |
| CompIntel | `/dashboard/comp-intel` | `competitors` | Filterable table with progress bars |
| PitchDoctor | `/dashboard/pitch-doctor` | `pitchDecks` | Animated SVG score ring, category breakdown |
| Investor Finder | `/dashboard/investor-finder` | `investors` | Search + stage/focus filters, match score bars |
| Market Analyzer | `/dashboard/market-analyzer` | `marketData` | TAM/SAM/SOM animated bar chart |
| SWOT | `/dashboard/swot` | `swotData` | 4-quadrant grid layout |
| GTM Planner | `/dashboard/gtm` | `gtmData` | Target markets table, channel strategies |
| Business Model | `/dashboard/business-model` | `businessModelData` | Revenue stream breakdown |
| Financial | `/dashboard/financial` | `financialData` | Multi-year financial tables |
| Valuation | `/dashboard/valuation` | `valuationData` | 4 valuation method cards |
| Due Diligence | `/dashboard/due-diligence` | `dueDiligenceData` | Status-categorized checklists |
| Competitor Tracker | `/dashboard/competitor-tracker` | `competitorTrackerData` | Trend indicators |
| Tasks | `/dashboard/tasks` | `tasks` | Filterable table with priority badges |
| Kanban | `/dashboard/kanban` | `kanbanData` | 4-column board layout |
| Calendar | `/dashboard/calendar` | `calendarEvents` | Event cards grouped by date |
| Email | `/dashboard/email` | `emailCampaigns`, `emailInbox` | Campaign stats + inbox preview |
| Research Assistant | `/dashboard/research-assistant` | `researchTopics` | Research cards |
| Document Generator | `/dashboard/document-generator` | None inferred | Status unknown |
| Settings | `/dashboard/settings` | `billingData`, `teamMembers`, `apiKeys`, `notifications` | Settings tabs (hardcoded) |

## Key Patterns

- All KPI cards use the `KpiCard` component from `@startos/ui` with `index` prop for staggered animation
- Bar charts are hand-coded using `motion.div` with inline height calculations
- No actual charts library (Recharts/Chart.js) is used
- All tables are hand-coded HTML tables with `motion.tr` for row animations
- The **register page** (`src/app/register/page.tsx`) submits to nowhere — `handleRegister` uses `setTimeout` to simulate and redirects without creating an account
- The **login page** (`src/app/login/page.tsx`) uses `next-auth/react` `signIn` for credentials but the API backend has a full auth implementation
