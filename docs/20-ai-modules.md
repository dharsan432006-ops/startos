# AI Modules

## Planned Module Structure

The directory `apps/api/src/ai/` contains 27 empty subdirectories representing planned AI modules:

| Directory | Intended Purpose |
|-----------|-----------------|
| `chat/` | Conversational AI (likely placeholder) |
| `forecast/` | Revenue/forecast predictions |
| `competitor-analysis/` | Competitive intelligence |
| `pitch-doctor/` | Pitch deck analysis |
| `investor-finder/` | Investor matching |
| `market-analysis/` | Market research |
| `swot/` | SWOT analysis generation |
| `go-to-market/` | GTM strategy |
| `business-model/` | Business model analysis |
| `financial-analysis/` | Financial modeling |
| `valuation/` | Business valuation |
| `due-diligence/` | Due diligence checks |
| `competitor-tracking/` | Competitor monitoring |
| `research/` | Research assistance |
| `document-gen/` | Document generation |
| `task-automation/` | Task management |
| `email-assistant/` | Email assistance |
| `calendar-assistant/` | Calendar management |
| `dashboard/` | Dashboard intelligence |
| `analytics/` | Advanced analytics |
| `profile/` | User profiling |
| `recommendations/` | Recommendation engine |
| `sentiment/` | Sentiment analysis |
| `summarization/` | Content summarization |
| `extraction/` | Data extraction |
| `classification/` | Content classification |
| `translation/` | Language translation |

## Status

All 27 subdirectories contain **zero TypeScript files**. This is the single largest gap between the application's scope and its actual implementation.

## Web UI Readiness

All 20+ dashboard pages import mock data, suggesting that each was intended to call one of these AI modules. The web UI is structurally complete but the backend AI pipeline is entirely unimplemented.
