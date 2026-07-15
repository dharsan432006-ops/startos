You are a senior product architect, full-stack engineer, AI engineer, UX designer, and startup CTO.

Your task is to improve my existing StartOS project by implementing a focused, high-value roadmap for early-stage startup founders.

Do not turn the project into a bloated all-in-one platform.

The core product should become:

“An AI-powered fundraising intelligence workspace that helps early-stage founders improve their pitch, measure fundraising readiness, forecast financial health, understand competitors, and find suitable investors.”

Before changing anything, inspect the actual repository, current architecture, database schema, existing pages, mock data, API routes, AI provider layer, authentication, and reusable components.

Do not assume that a feature is working because a UI page exists.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
STRICT SCOPE CONTROL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Do NOT build the following features during this roadmap:

- Email client
- Full CRM
- Whiteboard
- Advanced Kanban system
- Social network
- Native mobile application
- Plugin marketplace
- Multi-agent architecture
- Dozens of unrelated AI modules
- Complex billing system
- Real-time collaborative editing
- Blockchain features

Do not delete these existing modules unless they are broken or unnecessary.

For unfinished modules:

- Keep their route only when useful
- Mark them clearly as “Coming Soon”
- Prevent users from confusing mock interfaces with real functionality
- Do not spend development time completing them now
- Remove unsupported marketing claims about them

The priority is depth, reliability, and one connected founder workflow.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PRIMARY USER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Target user:

Early-stage startup founders, primarily pre-seed and seed stage.

Their main goals are:

- Improve their pitch deck
- Understand fundraising weaknesses
- Prepare for investor meetings
- Forecast runway and financial risk
- Find suitable investors
- Understand competitors
- Know exactly what action to take next

Every feature must support one or more of these goals.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FREE AI REQUIREMENT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Use only free or locally runnable AI options.

Preferred provider order:

1. Ollama with configurable open-source models
2. Google Gemini free-tier API as an optional cloud provider
3. Deterministic demo mode when no AI provider is configured

Do not add paid-only dependencies or services.

Create a provider abstraction so AI providers can be changed without rewriting business logic.

Clearly label simulated output when demo mode is active.

Never present simulated data as real AI analysis.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PHASE 0 — VERIFY THE CURRENT PROJECT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Before implementation:

1. Inspect the repository.
2. Identify all existing related pages, APIs, database models, schemas, mock data, and reusable components.
3. Run:
   - TypeScript type checking
   - Lint
   - Frontend build
   - Backend build
   - Prisma validation
   - Existing tests
4. Identify:
   - Working features
   - Mock-only features
   - Broken features
   - Missing backend integrations
   - Reusable components
   - Duplicate or conflicting implementations
5. Create an implementation report containing:
   - Feature
   - Current status
   - Existing path
   - Required changes
   - Risk
   - Estimated effort

Do not begin by rewriting the entire application.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PHASE 1 — STRONG DEMO
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Implement these features first:

1. Startup Profile
2. PitchDoctor upload and analysis
3. Fundraising Readiness Score
4. AI recommendations
5. Analysis history
6. Demo workspace
7. PDF report

Complete Phase 1 fully before starting Phase 2.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. STARTUP PROFILE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Create a central startup profile that becomes the shared source of truth for all modules.

Collect and store:

- Startup name
- Logo
- Website
- Short description
- Industry
- Sub-industry
- Business model
- Startup stage
- Founding year
- Headquarters
- Target market
- Target customer
- Problem statement
- Solution
- Unique value proposition
- Revenue model
- Current monthly revenue
- Monthly expenses
- Monthly growth rate
- Churn rate
- Number of users or customers
- Team size
- Funding raised
- Current funding target
- Intended use of funds
- Main competitors
- Founder details

Requirements:

- Multi-step onboarding form
- Zod validation
- Save progress
- Edit profile later
- Completion percentage
- Clear missing-information indicators
- Use profile data in every future analysis
- Never silently invent missing information

Add a startup-context service that provides normalized profile data to PitchDoctor, Founder Copilot, Investor Finder, ForecastIQ, and other connected modules.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
2. PITCHDOCTOR UPLOAD AND ANALYSIS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Build PitchDoctor as the flagship end-to-end feature.

User flow:

1. User opens PitchDoctor
2. Uploads a PDF pitch deck
3. File is validated
4. Text is extracted page by page
5. Deck structure is detected
6. AI analyzes the content
7. Results are validated
8. Analysis is stored
9. User sees a complete report
10. User can reopen it later

File validation:

- PDF only for MVP
- Configurable size limit
- Page-count limit
- Safe filename handling
- MIME validation
- User-friendly error messages

Analysis output:

- Overall investor-readiness score
- Problem clarity
- Solution strength
- Market opportunity
- Business model
- Traction
- Competitive positioning
- Go-to-market
- Financial credibility
- Team strength
- Storytelling quality
- Ask and use-of-funds clarity

Also generate:

- Slide-by-slide feedback
- Missing-slide detection
- Contradictory claims
- Unsupported claims
- Weak or vague statements
- Key strengths
- Critical weaknesses
- Suggested rewritten text
- Questions investors may ask
- Priority improvements
- Final verdict

Every result must distinguish:

- Evidence from the deck
- Evidence from the Startup Profile
- AI inference
- Missing information

Never fabricate financial data, traction, customers, partnerships, or market facts.

Use structured JSON with Zod validation.

If AI output is invalid:

1. Retry once with a correction prompt
2. Return a safe error if it still fails
3. Do not save malformed results

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
3. FUNDRAISING READINESS SCORE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Create one central score from 0 to 100.

Suggested categories:

- Pitch quality
- Market clarity
- Problem-solution fit
- Traction
- Financial health
- Team strength
- Competitive differentiation
- Investor fit
- Data-room completeness
- Fundraising preparedness

Requirements:

- Weighted scoring system
- Explain how each category affects the total
- Avoid false precision
- Show confidence level
- Show missing-data penalty
- Show score movement over time
- Store score history
- Allow recalculation after profile or deck updates

Example output:

Fundraising Readiness: 72/100

Strengths:
- Clear problem
- Strong market opportunity
- Experienced team

Critical gaps:
- Weak traction evidence
- No financial assumptions
- Unclear fundraising ask

The score must be based on transparent rules and verified AI output, not arbitrary random numbers.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
4. AI RECOMMENDATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

After every analysis, generate a prioritized action plan.

Categories:

Critical:
- Must fix before investor outreach

Important:
- Should fix this week

Recommended:
- Improves quality but is not blocking

Optional:
- Nice-to-have improvement

Each recommendation should contain:

- Title
- Explanation
- Why it matters
- Evidence source
- Suggested action
- Effort estimate
- Expected impact
- Status
- Related slide or profile field

Allow users to:

- Mark complete
- Dismiss
- Reopen
- Convert to task
- Add notes
- Filter by priority
- Sort by effort or impact

Do not generate generic advice when specific deck evidence is available.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
5. ANALYSIS HISTORY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Create a complete history page.

Show:

- Deck name
- Upload date
- Analysis date
- Overall score
- Status
- Score movement
- Version number
- Completed recommendations
- Provider used
- Demo or real analysis label

Support:

- Open analysis
- Compare versions
- Rename
- Delete with confirmation
- Retry failed analysis
- Search
- Filter
- Pagination

Do not overwrite previous analysis results when a deck is reanalyzed.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
6. DEMO WORKSPACE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Create one polished fictional startup workspace for demonstrations.

Include:

- Startup profile
- Sample pitch deck
- Analysis report
- Financial metrics
- Competitor records
- Investor matches
- Recommendations
- Analysis history
- Tasks
- Dashboard insights

Requirements:

- Clearly label all data as demo data
- Keep demo data isolated from real user data
- Add “Explore Demo Workspace”
- Allow resetting the demo workspace
- Do not show fake demo metrics inside real workspaces
- Use internally consistent numbers and relationships

The demo workspace should make the product immediately understandable without requiring the user to enter data.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
7. PDF REPORT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Create a professional printable report.

Include:

- Cover page
- Startup overview
- Fundraising Readiness Score
- Score breakdown
- Deck summary
- Strengths
- Weaknesses
- Slide-by-slide feedback
- Missing information
- Investor questions
- Priority action plan
- Final verdict
- Disclaimer explaining AI limitations

Requirements:

- Print-friendly layout
- Consistent branding
- Page numbers
- Generated date
- Analysis version
- Demo-mode label when applicable
- No clipped charts or content
- Secure download authorization

Use an open-source PDF generation method already compatible with the project.

Do not add PPTX export in Phase 1.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PHASE 1 DASHBOARD
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Redesign dashboard metrics around the actual product.

Replace generic SaaS metrics with:

- Fundraising Readiness Score
- Latest Pitch Score
- Decks analyzed
- Recommendations remaining
- Profile completion
- Critical risks
- Recent analyses
- Latest score improvement

Primary CTA:

“Analyze a Pitch Deck”

Secondary actions:

- Complete Startup Profile
- Open Latest Report
- Explore Demo Workspace

Do not display fabricated revenue, user count, churn, or growth metrics unless they come from the user’s Startup Profile or demo workspace.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PHASE 2 — CONNECTED INTELLIGENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Start Phase 2 only after Phase 1 builds, works, and has tests.

Implement:

1. Founder Copilot
2. Investor Match Score
3. Financial Scenario Simulator
4. Competitor Battlecards
5. Shared context across modules

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. FOUNDER COPILOT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Build a context-aware assistant, not a generic chatbot.

Founder Copilot should use:

- Startup Profile
- PitchDoctor reports
- Readiness Score
- Recommendations
- Analysis history
- Financial scenarios
- Competitor battlecards
- Investor matches

Supported questions:

- What are my biggest fundraising weaknesses?
- Why is my pitch score low?
- What should I improve first?
- Which investor should I approach first?
- What questions are investors likely to ask?
- How can I strengthen my traction slide?
- Create a seven-day fundraising plan.
- What changed between my deck versions?

Requirements:

- Streaming responses
- Conversation history
- Source references
- Clear distinction between facts and inference
- Suggested prompts
- Save conversations
- No unsupported claims
- Workspace isolation
- Token and context limits

Do not add multi-agent workflows.

One reliable assistant with tools is enough.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
2. INVESTOR MATCH SCORE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Create a structured investor matching system.

For each investor calculate:

- Overall match
- Startup-stage fit
- Industry fit
- Geography fit
- Cheque-size fit
- Business-model fit
- Portfolio overlap
- Competitive conflict
- Follow-on potential
- Confidence level

Output:

- Match percentage
- Why it is a fit
- Possible concerns
- Portfolio conflicts
- Recommended outreach angle
- Suggested subject line
- Suggested first message
- Required proof points before outreach

Use verified or clearly labeled dataset sources.

If using sample investor data, mark it as demo data.

Do not invent investor activity, cheque sizes, portfolio companies, or contact information.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
3. FINANCIAL SCENARIO SIMULATOR
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Create an interactive forecasting tool.

Inputs:

- Current revenue
- Monthly expenses
- Growth rate
- Churn
- Hiring plan
- Salary costs
- Marketing spend
- Funding received
- Planned funding
- Pricing changes

Outputs:

- Burn rate
- Runway
- Break-even month
- Cash balance
- Best-case scenario
- Expected scenario
- Worst-case scenario
- Risk alerts
- Key assumptions

Requirements:

- Interactive sliders and inputs
- Instant recalculation
- Editable assumptions
- Save scenarios
- Compare scenarios
- Explain formulas
- Visual charts
- Export summary
- Never present forecasts as guaranteed outcomes

Use deterministic calculations for financial projections.

Use AI only to explain results and risks.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
4. COMPETITOR BATTLECARDS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Create actionable competitor battlecards.

Each card should include:

- Competitor name
- Overview
- Target users
- Pricing
- Main features
- Strengths
- Weaknesses
- Market positioning
- Threat score
- Differentiation opportunity
- Recommended response
- Sales positioning
- Evidence source
- Last updated date

Allow:

- Add competitor manually
- Edit competitor
- Compare two competitors
- Archive
- Filter by threat
- Generate positioning summary

Do not fabricate current web data.

If live web research is unavailable, require the user to provide sources or clearly mark the result as demo data.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
5. SHARED CONTEXT ACROSS MODULES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Create a reusable Startup Context layer.

It should normalize:

- Profile data
- Pitch analysis
- Financial scenarios
- Competitor analysis
- Investor preferences
- Recommendations
- User activity

Requirements:

- One clear schema
- Workspace-scoped retrieval
- Permission-aware access
- Versioning
- Missing-field handling
- No duplication of context-building logic
- Token-budget control
- Field-level source attribution

Each module should consume shared context through a single service rather than directly assembling unrelated database records.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PHASE 3 — DIFFERENTIATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Begin only after Phase 1 and Phase 2 are stable.

Implement:

1. Investor Q&A Simulator
2. Pitch version comparison
3. Recommendation-to-task workflow
4. Team collaboration
5. Accelerator dashboard

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. INVESTOR Q&A SIMULATOR
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Create an investor interview simulator based on the startup’s actual deck and profile.

Modes:

- Friendly investor
- Standard investor
- Skeptical investor
- Rapid-fire questions

Features:

- Personalized questions
- Follow-up questions
- Text answers
- Optional browser voice input if supported without paid services
- Answer scoring
- Clarity feedback
- Evidence feedback
- Vagueness detection
- Suggested stronger answer
- Session report
- Practice history

Scoring should include:

- Clarity
- Confidence
- Specificity
- Evidence
- Conciseness
- Strategic understanding

Do not simulate abusive or inappropriate behavior.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
2. PITCH VERSION COMPARISON
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Allow users to compare two deck analyses.

Show:

- Overall score change
- Category score change
- Added slides
- Removed slides
- Improved claims
- New weaknesses
- Resolved recommendations
- Remaining recommendations
- Content differences
- Final improvement summary

Use a clear side-by-side interface.

Do not compare only filenames or upload dates.

Compare extracted and analyzed content.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
3. RECOMMENDATION-TO-TASK WORKFLOW
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Allow users to convert recommendations into lightweight tasks.

Task fields:

- Title
- Description
- Priority
- Due date
- Status
- Related analysis
- Related slide
- Assignee
- Notes

Keep the task system simple.

Do not build an advanced Kanban or full project-management platform.

Views:

- My tasks
- Critical fixes
- Completed
- Due soon

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
4. TEAM COLLABORATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Add basic team collaboration.

Include:

- Invite members
- Roles
- Comments
- Mentions
- Assign tasks
- Share reports
- Activity history

Suggested roles:

- Owner
- Admin
- Member
- Viewer

Do not build real-time collaborative document editing.

Normal server-based comments and updates are sufficient.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
5. ACCELERATOR DASHBOARD
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Create a future B2B dashboard for startup accelerators.

Allow authorized accelerator users to view:

- Portfolio startups
- Readiness scores
- Score changes
- Critical blockers
- Program progress
- Pitch analysis status
- Mentor recommendations
- Report completion

Requirements:

- Strict workspace isolation
- Startup consent
- Role-based access
- Aggregated program view
- Individual startup view

Do not expose one startup’s private data to another startup.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
DATABASE AND API REQUIREMENTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Use the existing database architecture when reasonable.

Add or update models only when required.

Likely entities include:

- StartupProfile
- PitchDeck
- PitchDeckVersion
- PitchAnalysis
- ScoreBreakdown
- Recommendation
- RecommendationStatus
- AnalysisEvidence
- FinancialScenario
- Competitor
- CompetitorBattlecard
- Investor
- InvestorMatch
- CopilotConversation
- CopilotMessage
- PracticeSession
- PracticeQuestion
- Task
- TeamMember
- Comment

Requirements:

- Workspace ownership
- Created and updated timestamps
- Proper foreign keys
- Useful indexes
- Pagination
- Soft deletion only when genuinely needed
- No duplicated JSON when relational fields are more appropriate
- JSON only for flexible analysis structures
- Zod validation for all APIs
- Authorization on every workspace-scoped route

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PROCESSING STATUS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For long-running operations use statuses such as:

- PENDING
- UPLOADING
- PROCESSING
- ANALYZING
- COMPLETED
- FAILED
- CANCELLED

Persist status in the database.

Show progress in the UI.

Provide meaningful failure messages.

Allow retry when safe.

Do not show fake percentage progress unless actual progress can be measured.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
UX REQUIREMENTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The product should feel focused and action-oriented.

Every major screen should answer:

- What is happening?
- Why does it matter?
- What should the founder do next?

Use:

- Clear hierarchy
- One dominant CTA per screen
- Loading skeletons
- Empty states
- Error states
- Retry actions
- Tooltips
- Accessible forms
- Responsive layouts
- Reduced-motion support
- Keyboard navigation
- Clear real-data versus demo-data labels

Avoid:

- Huge empty charts
- Decorative widgets with no purpose
- Generic dashboard metrics
- Excessive glassmorphism
- Slow entrance animations
- Too many navigation items
- AI badges on every feature
- Fake “live” activity

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
TESTING REQUIREMENTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Add tests phase by phase.

Phase 1 critical tests:

- Startup Profile creation and editing
- Required-field validation
- PDF upload validation
- Pitch analysis creation
- Invalid AI response handling
- Analysis persistence
- Workspace isolation
- Readiness score calculation
- Recommendation status updates
- Analysis-history retrieval
- Demo workspace isolation
- PDF report authorization

Phase 2 tests:

- Copilot source grounding
- Investor score calculation
- Financial formulas
- Scenario persistence
- Competitor CRUD
- Shared-context authorization

Phase 3 tests:

- Version comparison
- Practice-session scoring
- Task conversion
- Team permissions
- Accelerator access control

Use unit, integration, and end-to-end tests for critical workflows.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PERFORMANCE REQUIREMENTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

- Do not load all modules on dashboard startup
- Lazy-load heavy charts and PDF viewers
- Paginate history and investor lists
- Cache safe deterministic outputs
- Avoid repeated AI calls
- Cache document extraction results
- Stream AI responses where supported
- Limit prompt context size
- Use server components for noninteractive content
- Avoid unnecessary Framer Motion wrappers
- Do not add unused dependencies
- Measure bundle impact after every phase

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
SECURITY REQUIREMENTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

- Validate workspace membership
- Validate every uploaded file
- Enforce file-size limits
- Protect report downloads
- Never expose AI keys to the browser
- Never log secrets or full pitch decks
- Rate-limit AI and upload endpoints
- Sanitize user-generated content
- Validate all AI outputs
- Prevent cross-workspace access
- Ensure demo mode cannot expose real data
- Keep development auth bypass disabled in production

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
IMPLEMENTATION RULES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

- Complete one phase before starting the next.
- Do not build all phases in one uncontrolled change.
- Do not rewrite the entire codebase.
- Preserve existing working architecture.
- Reuse existing UI components when appropriate.
- Remove mock data only when real data replaces it.
- Clearly label any remaining mock data.
- Do not add TODO-only implementations.
- Do not mark unfinished features as complete.
- Do not hide errors with `any`, disabled linting, or suppressed TypeScript checks.
- Do not add paid services.
- Do not build excluded features.
- Do not add multi-agent architecture.
- Do not claim production readiness without verification.
- Run build, lint, type-check, and tests after every phase.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
REQUIRED EXECUTION METHOD
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Before each phase:

1. Explain what currently exists.
2. List exact files that will change.
3. List database changes.
4. List API changes.
5. List UI changes.
6. Identify risks.
7. Provide an implementation checklist.

After each phase:

1. List files changed.
2. Explain the implementation.
3. Report migrations.
4. Report environment variables.
5. Report tests added.
6. Report commands run.
7. Report build results.
8. Report remaining limitations.
9. Stop and wait before beginning the next phase.

Do not continue automatically into the next phase.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FIRST ACTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Start with Phase 0 and Phase 1 planning only.

Do not implement Phase 2 or Phase 3 yet.

Inspect the repository and return:

1. Current feature-status matrix
2. Reusable existing code
3. Broken or mock-only areas
4. Proposed Phase 1 architecture
5. Database changes
6. API endpoints
7. UI pages and components
8. Free AI integration design
9. Security plan
10. Test plan
11. File-by-file implementation plan
12. Estimated implementation order

After presenting the plan, wait for approval before changing code.