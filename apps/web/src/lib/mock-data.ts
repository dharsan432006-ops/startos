export interface DashboardStat {
  label: string
  value: string
  change: string
  positive: boolean
}

export const dashboardStats: DashboardStat[] = [
  { label: 'Total Revenue', value: '$128,430', change: '+12.5%', positive: true },
  { label: 'Active Users', value: '2,847', change: '+8.2%', positive: true },
  { label: 'MRR', value: '$128,430', change: '+12.5%', positive: true },
  { label: 'ARR', value: '$1.54M', change: '+15.3%', positive: true },
  { label: 'Growth Rate', value: '23.5%', change: '+4.3%', positive: true },
  { label: 'Churn Rate', value: '2.1%', change: '-0.5%', positive: true },
]

export interface ActivityItem {
  id: string
  action: string
  time: string
  type: 'ai' | 'alert' | 'success' | 'match' | 'report'
}

export const recentActivity: ActivityItem[] = [
  { id: 'a1', action: 'AI analysis completed for Q2 revenue forecast', time: '2 min ago', type: 'ai' },
  { id: 'a2', action: 'New competitor alert: DataBot AI raised $120M Series C', time: '15 min ago', type: 'alert' },
  { id: 'a3', action: 'Investor match found: Sequoia Capital fits your profile', time: '1 hour ago', type: 'match' },
  { id: 'a4', action: 'Pitch deck "Series A Round" scored 87/100', time: '2 hours ago', type: 'success' },
  { id: 'a5', action: 'Monthly growth report generated — 23.5% MoM', time: '3 hours ago', type: 'report' },
  { id: 'a6', action: 'Burn rate analysis: $68K this month (down 5.6%)', time: '5 hours ago', type: 'ai' },
  { id: 'a7', action: 'MarketLens updated their pricing — starting at $159/mo', time: '6 hours ago', type: 'alert' },
  { id: 'a8', action: 'ARR milestone: $1.54M annual recurring revenue', time: '12 hours ago', type: 'success' },
  { id: 'a9', action: 'New feature request analysis ready for review', time: '1 day ago', type: 'ai' },
  { id: 'a10', action: 'Q3 competitive landscape report completed', time: '1 day ago', type: 'report' },
]

export interface MonthData {
  month: string
  value: number
}

export const revenueChartData: MonthData[] = [
  { month: 'Jan', value: 95000 },
  { month: 'Feb', value: 102000 },
  { month: 'Mar', value: 108000 },
  { month: 'Apr', value: 112000 },
  { month: 'May', value: 118000 },
  { month: 'Jun', value: 122000 },
  { month: 'Jul', value: 128000 },
  { month: 'Aug', value: 135000 },
  { month: 'Sep', value: 142000 },
  { month: 'Oct', value: 148000 },
  { month: 'Nov', value: 155000 },
  { month: 'Dec', value: 165000 },
]

export const burnRateData: MonthData[] = [
  { month: 'Jan', value: 82000 },
  { month: 'Feb', value: 79000 },
  { month: 'Mar', value: 76000 },
  { month: 'Apr', value: 74000 },
  { month: 'May', value: 72000 },
  { month: 'Jun', value: 68000 },
]

export const userGrowthData: MonthData[] = [
  { month: 'Jan', value: 1800 },
  { month: 'Feb', value: 1950 },
  { month: 'Mar', value: 2100 },
  { month: 'Apr', value: 2200 },
  { month: 'May', value: 2350 },
  { month: 'Jun', value: 2480 },
  { month: 'Jul', value: 2600 },
  { month: 'Aug', value: 2700 },
  { month: 'Sep', value: 2847 },
  { month: 'Oct', value: 2950 },
  { month: 'Nov', value: 3100 },
  { month: 'Dec', value: 3250 },
]

export interface Competitor {
  id: string
  name: string
  description: string
  pricing: string
  funding: string
  marketShare: number
  features: string[]
  strengths: string[]
  weaknesses: string[]
}

export const competitors: Competitor[] = [
  { id: 'c1', name: 'DataBot AI', description: 'Enterprise AI platform for data automation and decision intelligence', pricing: '$199/mo', funding: '$120M', marketShare: 18, features: ['AI automation', 'Decision intelligence', 'Enterprise SSO', 'Custom models', 'API access'], strengths: ['Strong enterprise adoption', 'Advanced AI capabilities', 'Large funding runway'], weaknesses: ['High price point', 'Steep learning curve', 'Limited SMB support'] },
  { id: 'c2', name: 'AnalytixPro', description: 'Comprehensive analytics platform with real-time dashboards and reporting', pricing: '$89/mo', funding: '$45M', marketShare: 22, features: ['Real-time dashboards', 'Custom reports', 'Data connectors', 'Team collaboration', 'Mobile app'], strengths: ['Largest market share', 'Affordable pricing', 'User-friendly UX'], weaknesses: ['Limited AI features', 'No forecasting tools', 'Basic automation'] },
  { id: 'c3', name: 'InsightAI', description: 'AI-powered business insights and recommendation engine', pricing: '$149/mo', funding: '$80M', marketShare: 12, features: ['AI recommendations', 'Pattern detection', 'Anomaly alerts', 'Trend analysis', 'Natural language queries'], strengths: ['Advanced ML models', 'Strong NLP capabilities', 'Good integrations'], weaknesses: ['Expensive for teams', 'Limited customization', 'Data import complexity'] },
  { id: 'c4', name: 'PredictHQ', description: 'Predictive analytics and forecasting platform for business planning', pricing: '$129/mo', funding: '$25M', marketShare: 8, features: ['Predictive modeling', 'Scenario planning', 'Demand forecasting', 'Risk analysis', 'What-if simulations'], strengths: ['Best-in-class forecasting', 'Accurate predictions', 'Scenario tools'], weaknesses: ['Narrow use case', 'Smaller ecosystem', 'Limited integrations'] },
  { id: 'c5', name: 'MarketLens', description: 'Market intelligence and competitive analysis platform', pricing: '$159/mo', funding: '$60M', marketShare: 10, features: ['Market tracking', 'Competitor monitoring', 'Share analysis', 'Trend detection', 'Report generation'], strengths: ['Deep market data', 'Real-time monitoring', 'Quality reports'], weaknesses: ['High cost', 'Data overload', 'Slow onboarding'] },
  { id: 'c6', name: 'Competly', description: 'Competitive analysis tool for startups and growth teams', pricing: '$79/mo', funding: '$15M', marketShare: 5, features: ['Competitor tracking', 'Landscape maps', 'Battle cards', 'Alerting', 'Team sharing'], strengths: ['Affordable', 'Focused features', 'Quick setup'], weaknesses: ['Limited scale', 'Less enterprise features', 'Basic AI'] },
  { id: 'c7', name: 'StrategistAI', description: 'Strategic planning and execution platform powered by artificial intelligence', pricing: '$199/mo', funding: '$95M', marketShare: 7, features: ['Strategy mapping', 'OKR tracking', 'AI recommendations', 'Execution workflows', 'Board reporting'], strengths: ['Strategic depth', 'Strong board features', 'AI planning'], weaknesses: ['Expensive', 'Complex setup', 'Overkill for small teams'] },
  { id: 'c8', name: 'FounderAI', description: 'All-in-one toolkit for startup founders with AI-powered guidance', pricing: '$49/mo', funding: '$5M', marketShare: 3, features: ['Founder playbooks', 'AI coaching', 'Milestone tracking', 'Pitch preparation', 'Investor database'], strengths: ['Very affordable', 'Founder-focused', 'Good for early stage'], weaknesses: ['Limited growth', 'Small team', 'Narrow feature set'] },
  { id: 'c9', name: 'PitchMaster', description: 'AI-powered pitch deck creation and analysis platform', pricing: '$99/mo', funding: '$12M', marketShare: 4, features: ['Deck creation', 'AI scoring', 'Template library', 'Investor sharing', 'Analytics dashboard'], strengths: ['Great deck quality', 'Investor-ready templates', 'Scoring accuracy'], weaknesses: ['Narrow focus', 'No business tools', 'Limited analytics'] },
  { id: 'c10', name: 'Vesture', description: 'Startup valuation and financial modeling platform', pricing: '$149/mo', funding: '$30M', marketShare: 3, features: ['Valuation models', 'Financial modeling', 'Comparables analysis', 'Scenario planning', 'Investor reports'], strengths: ['Accurate valuations', 'Strong models', 'Trusted data'], weaknesses: ['Niche market', 'Expensive', 'Not for operations'] },
  { id: 'c11', name: 'CloudAnalytix', description: 'Enterprise cloud analytics with massive scale and real-time processing', pricing: '$299/mo', funding: '$200M', marketShare: 15, features: ['Cloud-native', 'Real-time processing', 'Petabyte scale', 'Advanced ML pipeline', 'Global infrastructure'], strengths: ['Massive infrastructure', 'Best performance', 'Enterprise-grade'], weaknesses: ['Very expensive', 'Complex deployment', 'Enterprise-only focus'] },
  { id: 'c12', name: 'DeepMetrics', description: 'Deep analytics platform with advanced statistical modeling', pricing: '$189/mo', funding: '$75M', marketShare: 6, features: ['Statistical modeling', 'Cohort analysis', 'Funnel optimization', 'Retention tracking', 'Custom metrics'], strengths: ['Powerful analytics', 'Great for data teams', 'Customizable'], weaknesses: ['Steep learning curve', 'No-code limited', 'Expensive for teams'] },
  { id: 'c13', name: 'GrowthBot', description: 'Automated growth tools and optimization engine for startups', pricing: '$69/mo', funding: '$8M', marketShare: 2, features: ['Growth automation', 'A/B testing', 'Campaign tracking', 'Conversion analysis', 'Channel optimization'], strengths: ['Easy to use', 'Good automation', 'Affordable'], weaknesses: ['Small market share', 'Limited analytics', 'Niche focus'] },
  { id: 'c14', name: 'ScaleIQ', description: 'Scaling analytics platform for high-growth startups', pricing: '$139/mo', funding: '$42M', marketShare: 5, features: ['Scaling metrics', 'Unit economics', 'Growth forecasting', 'Capacity planning', 'Funding readiness'], strengths: ['Growth-focused', 'Unit econ tracking', 'Good for Series A+'], weaknesses: ['Limited to growth stage', 'Narrow appeal', 'Less features for mature'] },
  { id: 'c15', name: 'FundPath', description: 'Fundraising management and investor relationship platform', pricing: '$99/mo', funding: '$20M', marketShare: 3, features: ['Investor CRM', 'Fundraising pipeline', 'Deal room', 'Cap table management', 'Investor updates'], strengths: ['Fundraising focus', 'Good CRM', 'Investor tools'], weaknesses: ['One-dimensional', 'No analytics', 'Limited growth tools'] },
  { id: 'c16', name: 'BoardAI', description: 'Board management and governance platform with AI insights', pricing: '$249/mo', funding: '$55M', marketShare: 4, features: ['Board portal', 'Meeting management', 'Governance tools', 'AI briefings', 'Document vault'], strengths: ['Board-specific', 'Strong governance', 'AI briefings'], weaknesses: ['Very expensive', 'Oversized for startups', 'Enterprise focus'] },
  { id: 'c17', name: 'TractionHub', description: 'Traction metrics and milestone tracking for early-stage startups', pricing: '$79/mo', funding: '$10M', marketShare: 2, features: ['Traction tracking', 'Milestone mapping', 'Metrics dashboard', 'Pitch support', 'Progress reports'], strengths: ['Traction focused', 'Simple UX', 'Seed-stage perfect'], weaknesses: ['Small team', 'Limited growth path', 'Basic analytics'] },
  { id: 'c18', name: 'Runway', description: 'Financial planning and cash flow management for startups', pricing: '$119/mo', funding: '$35M', marketShare: 4, features: ['Cash flow tracking', 'Financial forecasts', 'Expense management', 'Runway monitoring', 'Board reports'], strengths: ['Financial depth', 'Accurate forecasts', 'Startup specific'], weaknesses: ['Limited to finance', 'No growth features', 'Can integrate better'] },
  { id: 'c19', name: 'Deckster', description: 'AI presentation builder with pitch deck optimization engine', pricing: '$59/mo', funding: '$3M', marketShare: 1, features: ['Presentation AI', 'Slide generation', 'Design templates', 'Content scoring', 'Export tools'], strengths: ['Low cost', 'Great for decks', 'Simple tool'], weaknesses: ['Tiny market share', 'Very limited scope', 'No analysis tools'] },
  { id: 'c20', name: 'MarketMax', description: 'Market analysis and opportunity identification platform', pricing: '$169/mo', funding: '$48M', marketShare: 6, features: ['Market sizing', 'Opportunity scoring', 'Trend analysis', 'Competitive intel', 'Industry reports'], strengths: ['Market expertise', 'Data quality', 'Opportunity scoring'], weaknesses: ['Expensive', 'Report-heavy', 'Slow updates'] },
  { id: 'c21', name: 'PivotAI', description: 'Strategy pivot analysis and business model validation platform', pricing: '$89/mo', funding: '$18M', marketShare: 2, features: ['Pivot analysis', 'Model validation', 'Risk assessment', 'Market fit testing', 'Scenarios'], strengths: ['Unique angle', 'Good for pivots', 'Risk models'], weaknesses: ['Niche market', 'Limited adoption', 'Small team'] },
  { id: 'c22', name: 'VantagePoint', description: 'Competitive intelligence and market surveillance platform', pricing: '$139/mo', funding: '$28M', marketShare: 3, features: ['Competitive tracking', 'Market surveillance', 'Alert system', 'Intel reports', 'Battle cards'], strengths: ['Intel depth', 'Quality alerts', 'Good analysis'], weaknesses: ['Niche focus', 'No business tools', 'Expensive'] },
  { id: 'c23', name: 'ZenithAI', description: 'Enterprise AI suite combining analytics, forecasting, and automation', pricing: '$399/mo', funding: '$150M', marketShare: 10, features: ['Full AI suite', 'Analytics + automation', 'Custom deployment', 'White-label option', 'Dedicated support'], strengths: ['Complete platform', 'Premium features', 'Strong ML/AI'], weaknesses: ['Most expensive option', 'Complex for small teams', 'Long deployment'] },
  { id: 'c24', name: 'NovaMetrics', description: 'Lightweight startup analytics with essential metrics dashboards', pricing: '$49/mo', funding: '$2M', marketShare: 1, features: ['Core metrics', 'Simple dashboard', 'KPI tracking', 'Export reports', 'Email summaries'], strengths: ['Lowest price', 'Fast setup', 'Simple UX'], weaknesses: ['Very basic', 'No AI features', 'Minimal integrations'] },
]

export interface InvestorProfile {
  id: string
  name: string
  focus: string
  stage: string
  checkSize: string
  location: string
  portfolioCount: number
  notablePortfolio: string[]
  matchScore: number
}

export const investors: InvestorProfile[] = [
  { id: 'i1', name: 'Sequoia Capital', focus: 'Enterprise SaaS', stage: 'Series A', checkSize: '$10-50M', location: 'Menlo Park, CA', portfolioCount: 142, notablePortfolio: ['Stripe', 'Airbnb', 'DoorDash'], matchScore: 92 },
  { id: 'i2', name: 'Andreessen Horowitz', focus: 'AI/ML', stage: 'Seed-B', checkSize: '$5-100M', location: 'Menlo Park, CA', portfolioCount: 185, notablePortfolio: ['OpenAI', 'GitHub', 'Coinbase'], matchScore: 88 },
  { id: 'i3', name: 'Y Combinator', focus: 'Early Stage', stage: 'Pre-Seed/Seed', checkSize: '$500K-2M', location: 'Mountain View, CA', portfolioCount: 1500, notablePortfolio: ['Stripe', 'Reddit', 'Dropbox'], matchScore: 85 },
  { id: 'i4', name: 'Accel', focus: 'Enterprise', stage: 'Series A-B', checkSize: '$10-75M', location: 'Palo Alto, CA', portfolioCount: 98, notablePortfolio: ['Slack', 'UiPath', 'CrowdStrike'], matchScore: 82 },
  { id: 'i5', name: 'Index Ventures', focus: 'Consumer/Enterprise', stage: 'Seed-C', checkSize: '$5-100M', location: 'San Francisco, CA', portfolioCount: 112, notablePortfolio: ['Figma', 'Datadog', 'Notion'], matchScore: 79 },
  { id: 'i6', name: 'Lightspeed Venture Partners', focus: 'AI/SaaS', stage: 'Seed-B', checkSize: '$2-50M', location: 'Menlo Park, CA', portfolioCount: 125, notablePortfolio: ['Snap', 'Grubhub', 'Nuance'], matchScore: 76 },
  { id: 'i7', name: 'Bessemer Venture Partners', focus: 'Cloud/SaaS', stage: 'Series A-C', checkSize: '$10-100M', location: 'San Francisco, CA', portfolioCount: 89, notablePortfolio: ['Shopify', 'Twilio', 'LinkedIn'], matchScore: 81 },
  { id: 'i8', name: 'Felicis Ventures', focus: 'Early Stage', stage: 'Seed-A', checkSize: '$1-15M', location: 'Menlo Park, CA', portfolioCount: 72, notablePortfolio: ['Supabase', 'Vercel', 'Mercury'], matchScore: 74 },
  { id: 'i9', name: 'First Round Capital', focus: 'Founder-Friendly', stage: 'Pre-Seed-A', checkSize: '$500K-10M', location: 'San Francisco, CA', portfolioCount: 95, notablePortfolio: ['Notion', 'Square', 'Uber'], matchScore: 90 },
  { id: 'i10', name: 'CRV', focus: 'Enterprise/Consumer', stage: 'Seed-B', checkSize: '$2-40M', location: 'Palo Alto, CA', portfolioCount: 65, notablePortfolio: ['Dropbox', 'DoorDash', 'Airtable'], matchScore: 73 },
  { id: 'i11', name: 'Benchmark Capital', focus: 'Tech', stage: 'Series A-B', checkSize: '$5-50M', location: 'San Francisco, CA', portfolioCount: 55, notablePortfolio: ['Uber', 'New Relic', 'Elastic'], matchScore: 80 },
  { id: 'i12', name: 'Greylock Partners', focus: 'Enterprise', stage: 'Seed-B', checkSize: '$2-40M', location: 'Menlo Park, CA', portfolioCount: 78, notablePortfolio: ['Facebook', 'LinkedIn', 'Airbnb'], matchScore: 77 },
  { id: 'i13', name: 'Founders Fund', focus: 'Thesis-Driven', stage: 'Seed-C', checkSize: '$1-100M', location: 'San Francisco, CA', portfolioCount: 48, notablePortfolio: ['SpaceX', 'Palantir', 'Stripe'], matchScore: 86 },
  { id: 'i14', name: 'Coatue Management', focus: 'Growth Stage', stage: 'Series B+', checkSize: '$25-200M', location: 'New York, NY', portfolioCount: 62, notablePortfolio: ['ByteDance', 'Instacart', 'Databricks'], matchScore: 68 },
  { id: 'i15', name: 'Tiger Global', focus: 'Multi-Stage', stage: 'Series A+', checkSize: '$10-150M', location: 'New York, NY', portfolioCount: 105, notablePortfolio: ['Microsoft', 'Alibaba', 'JD.com'], matchScore: 65 },
]

export interface SwotItem {
  title: string
  description: string
}

export interface SwotData {
  strengths: SwotItem[]
  weaknesses: SwotItem[]
  opportunities: SwotItem[]
  threats: SwotItem[]
}

export const swotData: SwotData = {
  strengths: [
    { title: 'Strong AI Engine', description: 'Proprietary AI models outperform competitors by 23% in accuracy benchmarks' },
    { title: 'Low Burn Rate', description: 'Monthly burn of $68K with $2.1M in reserves provides 31 months of runway' },
    { title: 'High User Growth', description: '8.2% MoM user growth with 2,847 active users and strong retention' },
    { title: 'Revenue Momentum', description: 'MRR of $128,430 growing 12.5% MoM with $1.54M ARR' },
    { title: 'Experienced Team', description: 'Leadership team with 3 prior exits and average 15 years industry experience' },
    { title: 'Niche Focus', description: 'Deep specialization in startup analytics with minimal direct competition' },
    { title: 'Capital Efficient', description: 'Achieved 2.5x growth with only $2M raised — highly capital efficient' },
    { title: 'Strong Unit Economics', description: 'CAC of $1,200, LTV of $14,400, LTV/CAC ratio of 12x' },
  ],
  weaknesses: [
    { title: 'Small Team Size', description: 'Only 10 team members limits capacity for rapid feature development' },
    { title: 'Limited Brand Awareness', description: 'Low brand recognition compared to established competitors like AnalytixPro' },
    { title: 'No Enterprise Tier', description: 'Missing enterprise features like SSO, RBAC, and dedicated support' },
    { title: 'Single Market Focus', description: 'Over-reliance on startup market leaves enterprise revenue untapped' },
    { title: 'API Immaturity', description: 'API capabilities lag behind competitors; limited developer ecosystem' },
    { title: 'Mobile Absence', description: 'No mobile app limits accessibility for on-the-go founders' },
  ],
  opportunities: [
    { title: 'Enterprise Expansion', description: '$200M+ enterprise segment is underserved for AI-powered startup-style analytics' },
    { title: 'International Markets', description: 'TAM of $150B includes 40% opportunity in EU and APAC markets' },
    { title: 'Strategic Partnerships', description: 'Potential partnerships with 15+ accelerators and venture firms' },
    { title: 'Vertical Integration', description: 'Add fundraising tools, valuation models, and board management features' },
    { title: 'White Label Product', description: 'Growing demand for white-label analytics from agencies and consultancies' },
    { title: 'API Platform', description: 'Developer API marketplace could add $500K+ ARR within 12 months' },
    { title: 'Acquisition Target', description: '3 larger competitors have shown interest; favorable M&A landscape' },
  ],
  threats: [
    { title: 'Competitive Pressure', description: 'CloudAnalytix ($200M) and DataBot AI ($120M) have massive funding advantages' },
    { title: 'Market Consolidation', description: 'Top 3 competitors hold 55% market share with increasing consolidation' },
    { title: 'Funding Winter', description: 'Down-round risks in current market; 40% fewer VC deals YoY' },
    { title: 'Talent War', description: 'AI/ML talent shortage driving 30% salary increases in engineering roles' },
    { title: 'AI Regulation', description: 'Pending AI regulation in EU and US could increase compliance costs by 25%' },
    { title: 'Platform Risk', description: 'Cloud cost increases (AWS 15% hike) could erode margins by 8%' },
  ],
}

export interface YearlyFinancial {
  year: number
  revenue: number
  expenses: number
  cashFlow: number
  burnRate: number
}

export interface RevenueStream {
  name: string
  percentage: number
  amount: number
}

export interface FinancialData {
  revenueByYear: YearlyFinancial[]
  revenueStreams: RevenueStream[]
  currentBurnRate: number
  cashReserves: number
  runway: number
}

export const financialData: FinancialData = {
  revenueByYear: [
    { year: 2024, revenue: 980000, expenses: 820000, cashFlow: 160000, burnRate: 82000 },
    { year: 2025, revenue: 1420000, expenses: 880000, cashFlow: 540000, burnRate: 74000 },
    { year: 2026, revenue: 1950000, expenses: 820000, cashFlow: 1130000, burnRate: 68000 },
  ],
  revenueStreams: [
    { name: 'Subscription', percentage: 72, amount: 92470 },
    { name: 'Professional Services', percentage: 14, amount: 17980 },
    { name: 'API Usage', percentage: 8, amount: 10274 },
    { name: 'Premium Support', percentage: 4, amount: 5137 },
    { name: 'Other', percentage: 2, amount: 2569 },
  ],
  currentBurnRate: 68000,
  runway: 2100000,
  cashReserves: 2100000,
}

export interface ValuationMethod {
  name: string
  value: number
  description: string
  confidence: string
  metrics: Record<string, string>
}

export interface ValuationData {
  dcf: ValuationMethod
  comparable: ValuationMethod
  vcMethod: ValuationMethod
  scorecard: ValuationMethod
  average: number
}

export const valuationData: ValuationData = {
  dcf: {
    name: 'Discounted Cash Flow',
    value: 14200000,
    description: 'Based on projected cash flows over 5 years with 25% discount rate',
    confidence: 'Moderate',
    metrics: { growthRate: '23.5%', discountRate: '25%', terminalValue: '$28.5M', projectionYears: '5' },
  },
  comparable: {
    name: 'Comparable Company Analysis',
    value: 11800000,
    description: 'Based on 6 comparable SaaS companies with median 8.2x ARR multiple',
    confidence: 'Low',
    metrics: { arrMultiple: '8.2x', arr: '$1.54M', compCount: '6', medianRevenue: '$12.3M' },
  },
  vcMethod: {
    name: 'VC Method',
    value: 12500000,
    description: 'Expected exit value of $85M in 5 years with 45% target return',
    confidence: 'Moderate',
    metrics: { exitValue: '$85M', targetReturn: '45%', timeHorizon: '5 years', dilutionFactor: '30%' },
  },
  scorecard: {
    name: 'Scorecard Method',
    value: 10500000,
    description: 'Weighted assessment against 6 industry benchmarks with angel investor adjustments',
    confidence: 'High',
    metrics: { teamScore: '85%', marketScore: '78%', productScore: '82%', competitiveScore: '70%' },
  },
  average: 12250000,
}

export interface Task {
  id: string
  title: string
  due: string
  priority: 'High' | 'Medium' | 'Low'
  status: 'todo' | 'in-progress' | 'done'
  assignee: string
}

export const tasks: Task[] = [
  { id: 't1', title: 'Complete Q3 financial forecast', due: '2026-06-20', priority: 'High', status: 'in-progress', assignee: 'Sarah Chen' },
  { id: 't2', title: 'Review competitor pricing analysis', due: '2026-06-18', priority: 'Medium', status: 'todo', assignee: 'Alex Rivera' },
  { id: 't3', title: 'Update pitch deck for Series A', due: '2026-06-25', priority: 'High', status: 'in-progress', assignee: 'Emily Watson' },
  { id: 't4', title: 'Prepare investor update newsletter', due: '2026-07-01', priority: 'Medium', status: 'todo', assignee: 'James Kim' },
  { id: 't5', title: 'Run burn rate optimization analysis', due: '2026-06-17', priority: 'High', status: 'done', assignee: 'Sarah Chen' },
  { id: 't6', title: 'Schedule Sequoia meeting prep', due: '2026-06-22', priority: 'High', status: 'todo', assignee: 'Emily Watson' },
  { id: 't7', title: 'Q2 user growth report', due: '2026-06-30', priority: 'Medium', status: 'todo', assignee: 'Alex Rivera' },
  { id: 't8', title: 'Feature comparison matrix update', due: '2026-06-19', priority: 'Low', status: 'todo', assignee: 'Mike Johnson' },
  { id: 't9', title: 'Revenue forecasting model v3', due: '2026-07-05', priority: 'Medium', status: 'todo', assignee: 'Sarah Chen' },
  { id: 't10', title: 'Competitor landscape report draft', due: '2026-06-21', priority: 'High', status: 'in-progress', assignee: 'Alex Rivera' },
  { id: 't11', title: 'Investor match analysis for Q3', due: '2026-06-28', priority: 'Medium', status: 'todo', assignee: 'Emily Watson' },
  { id: 't12', title: 'Update financial projections model', due: '2026-07-10', priority: 'High', status: 'todo', assignee: 'James Kim' },
  { id: 't13', title: 'Customer churn analysis deep dive', due: '2026-06-23', priority: 'High', status: 'in-progress', assignee: 'Mike Johnson' },
  { id: 't14', title: 'Market sizing validation study', due: '2026-07-15', priority: 'Low', status: 'todo', assignee: 'Alex Rivera' },
  { id: 't15', title: 'Build board deck for Q3 review', due: '2026-07-20', priority: 'Medium', status: 'todo', assignee: 'Emily Watson' },
  { id: 't16', title: 'Revenue leak analysis report', due: '2026-06-16', priority: 'High', status: 'done', assignee: 'Sarah Chen' },
  { id: 't17', title: 'GTM strategy document finalization', due: '2026-07-08', priority: 'Medium', status: 'todo', assignee: 'James Kim' },
  { id: 't18', title: 'Email campaign performance review', due: '2026-06-14', priority: 'Low', status: 'done', assignee: 'Mike Johnson' },
  { id: 't19', title: 'API pricing tier analysis', due: '2026-06-29', priority: 'Medium', status: 'todo', assignee: 'Sarah Chen' },
  { id: 't20', title: 'Team hiring plan for H2 2026', due: '2026-07-01', priority: 'High', status: 'todo', assignee: 'Emily Watson' },
  { id: 't21', title: 'Due diligence document collection', due: '2026-06-26', priority: 'High', status: 'in-progress', assignee: 'James Kim' },
  { id: 't22', title: 'Product roadmap Q3-Q4 planning', due: '2026-07-12', priority: 'Medium', status: 'todo', assignee: 'Emily Watson' },
  { id: 't23', title: 'Unit economics sensitivity analysis', due: '2026-06-14', priority: 'Low', status: 'done', assignee: 'Sarah Chen' },
  { id: 't24', title: 'Customer interview analysis', due: '2026-06-27', priority: 'Medium', status: 'todo', assignee: 'Mike Johnson' },
  { id: 't25', title: 'Competitor funding tracking database', due: '2026-07-03', priority: 'Low', status: 'todo', assignee: 'Alex Rivera' },
  { id: 't26', title: 'ARR milestone celebration planning', due: '2026-07-15', priority: 'Low', status: 'todo', assignee: 'Emily Watson' },
]

export interface KanbanCard {
  id: string
  title: string
  description: string
  priority: 'High' | 'Medium' | 'Low'
  assignee: string
  labels: string[]
}

export interface KanbanColumn {
  id: string
  title: string
  cards: KanbanCard[]
}

export interface KanbanData {
  columns: KanbanColumn[]
}

export const kanbanData: KanbanData = {
  columns: [
    {
      id: 'backlog',
      title: 'Backlog',
      cards: [
        { id: 'kb1', title: 'Mobile app analytics feature', description: 'Design mobile dashboard for founders', priority: 'Medium', assignee: 'Alex Rivera', labels: ['feature'] },
        { id: 'kb2', title: 'Enterprise SSO integration', description: 'Add SAML/OAuth SSO for enterprise tier', priority: 'Low', assignee: 'Mike Johnson', labels: ['enterprise'] },
        { id: 'kb3', title: 'API marketplace v1', description: 'Launch developer API marketplace', priority: 'Low', assignee: 'James Kim', labels: ['platform'] },
        { id: 'kb4', title: 'White-label analytics product', description: 'Build white-label offering for agencies', priority: 'Medium', assignee: 'Sarah Chen', labels: ['product'] },
        { id: 'kb5', title: 'Automated competitor alerts', description: 'Real-time competitor monitoring system', priority: 'Low', assignee: 'Alex Rivera', labels: ['feature', 'AI'] },
        { id: 'kb6', title: 'Investor CRM integration', description: 'Connect with investor relationship tools', priority: 'Low', assignee: 'Emily Watson', labels: ['integration'] },
      ],
    },
    {
      id: 'todo',
      title: 'To Do',
      cards: [
        { id: 'kb7', title: 'Q3 financial forecast', description: 'Build next quarter financial projections', priority: 'High', assignee: 'Sarah Chen', labels: ['finance'] },
        { id: 'kb8', title: 'Sequoia meeting preparation', description: 'Prepare deck and materials for Sequoia', priority: 'High', assignee: 'Emily Watson', labels: ['fundraising'] },
        { id: 'kb9', title: 'Competitor pricing report', description: 'Comprehensive pricing analysis', priority: 'Medium', assignee: 'Alex Rivera', labels: ['research'] },
        { id: 'kb10', title: 'Investor newsletter Q2', description: 'Quarterly investor update newsletter', priority: 'Medium', assignee: 'James Kim', labels: ['communications'] },
        { id: 'kb11', title: 'Growth metrics dashboard', description: 'Real-time growth metrics dashboard', priority: 'Medium', assignee: 'Mike Johnson', labels: ['analytics'] },
        { id: 'kb12', title: 'Hiring plan for H2', description: 'Define team expansion needs', priority: 'High', assignee: 'Emily Watson', labels: ['people'] },
        { id: 'kb13', title: 'API pricing tier analysis', description: 'Analyze optimal API pricing tiers', priority: 'Medium', assignee: 'Sarah Chen', labels: ['pricing'] },
      ],
    },
    {
      id: 'in-progress',
      title: 'In Progress',
      cards: [
        { id: 'kb14', title: 'Series A pitch deck v4', description: 'Update deck with Q2 metrics and traction', priority: 'High', assignee: 'Emily Watson', labels: ['fundraising'] },
        { id: 'kb15', title: 'Churn analysis deep dive', description: 'Investigate churn patterns and causes', priority: 'High', assignee: 'Mike Johnson', labels: ['research'] },
        { id: 'kb16', title: 'Competitive landscape report', description: 'Full competitive analysis with SWOT', priority: 'High', assignee: 'Alex Rivera', labels: ['research'] },
        { id: 'kb17', title: 'Due diligence document collection', description: 'Gather all DD docs for Series A', priority: 'High', assignee: 'James Kim', labels: ['fundraising'] },
        { id: 'kb18', title: 'Revenue model v3', description: 'Update revenue forecasting model', priority: 'Medium', assignee: 'Sarah Chen', labels: ['finance'] },
      ],
    },
    {
      id: 'done',
      title: 'Done',
      cards: [
        { id: 'kb19', title: 'Revenue leak analysis', description: 'Identify and fix revenue leakage points', priority: 'High', assignee: 'Sarah Chen', labels: ['finance'] },
        { id: 'kb20', title: 'SWOT analysis for Q2', description: 'Complete quarterly SWOT analysis', priority: 'Medium', assignee: 'Alex Rivera', labels: ['strategy'] },
        { id: 'kb21', title: 'Burn rate optimization', description: 'Reduce monthly burn by 15%', priority: 'High', assignee: 'Sarah Chen', labels: ['finance'] },
        { id: 'kb22', title: 'Email campaign performance', description: 'Review and optimize email campaigns', priority: 'Low', assignee: 'Mike Johnson', labels: ['marketing'] },
        { id: 'kb23', title: 'Unit economics sensitivity', description: 'Sensitivity analysis of unit economics', priority: 'Low', assignee: 'Sarah Chen', labels: ['finance'] },
        { id: 'kb24', title: 'Founder interview summaries', description: 'Summarize customer discovery calls', priority: 'Medium', assignee: 'Mike Johnson', labels: ['research'] },
        { id: 'kb25', title: 'Investor database cleanup', description: 'Clean and update investor CRM', priority: 'Low', assignee: 'Emily Watson', labels: ['ops'] },
      ],
    },
  ],
}

export interface CalendarEvent {
  id: string
  title: string
  date: string
  time: string
  type: 'meeting' | 'call' | 'deadline' | 'presentation' | 'social'
}

export const calendarEvents: CalendarEvent[] = [
  { id: 'e1', title: 'Sequoia Partner Intro Call', date: '2026-07-10', time: '10:00 AM', type: 'call' },
  { id: 'e2', title: 'Weekly Team Standup', date: '2026-07-06', time: '9:30 AM', type: 'meeting' },
  { id: 'e3', title: 'Board Meeting Q3 Prep', date: '2026-07-15', time: '2:00 PM', type: 'meeting' },
  { id: 'e4', title: 'Pitch Deck Review Session', date: '2026-07-08', time: '11:00 AM', type: 'presentation' },
  { id: 'e5', title: 'Q2 Financial Review', date: '2026-07-02', time: '1:00 PM', type: 'meeting' },
  { id: 'e6', title: 'a16z Partner Dinner', date: '2026-07-18', time: '7:00 PM', type: 'social' },
  { id: 'e7', title: 'Investor Update Deadline', date: '2026-07-01', time: '5:00 PM', type: 'deadline' },
  { id: 'e8', title: 'YC Alumni Demo Day', date: '2026-07-22', time: '9:00 AM', type: 'presentation' },
  { id: 'e9', title: 'Competitive Intel Sync', date: '2026-07-09', time: '3:00 PM', type: 'meeting' },
  { id: 'e10', title: 'Product Roadmap Review', date: '2026-07-11', time: '10:30 AM', type: 'meeting' },
  { id: 'e11', title: 'Financial Model Review', date: '2026-07-03', time: '2:30 PM', type: 'meeting' },
  { id: 'e12', title: 'Accel Partner Coffee', date: '2026-07-16', time: '8:00 AM', type: 'social' },
  { id: 'e13', title: 'Investor Data Room Deadline', date: '2026-07-20', time: '5:00 PM', type: 'deadline' },
  { id: 'e14', title: 'Founder Happy Hour', date: '2026-07-12', time: '6:00 PM', type: 'social' },
  { id: 'e15', title: 'Monthly All-Hands', date: '2026-07-25', time: '10:00 AM', type: 'meeting' },
]

export interface MarketData {
  tam: number
  sam: number
  som: number
  tamGrowth: number
  samGrowth: number
  somGrowth: number
  industryTrends: string[]
}

export const marketData: MarketData = {
  tam: 150000000000,
  sam: 45000000000,
  som: 5000000000,
  tamGrowth: 14.2,
  samGrowth: 18.5,
  somGrowth: 22.3,
  industryTrends: [
    'AI-driven analytics growing at 18.5% CAGR through 2030',
    'Startup analytics market expanding as funding rounds increase',
    'Enterprise AI adoption accelerates with 72% of companies investing',
    'Real-time competitive intelligence becoming standard practice',
    'Integration of generative AI in business planning tools',
    'Shift toward self-serve analytics platforms for non-technical users',
    'Growing demand for automated investor readiness scoring',
  ],
}

export interface TargetMarket {
  name: string
  description: string
  size: string
  growthRate: string
}

export interface ChannelStrategy {
  channel: string
  description: string
  budget: string
  roi: string
}

export interface GtmPhase {
  phase: string
  timeline: string
  focus: string
  milestones: string[]
}

export interface GtmData {
  targetMarkets: TargetMarket[]
  channelStrategies: ChannelStrategy[]
  phases: GtmPhase[]
}

export const gtmData: GtmData = {
  targetMarkets: [
    { name: 'Pre-Seed Startups', description: 'Idea-stage founders needing traction tracking and pitch preparation', size: '$2.5B', growthRate: '25%' },
    { name: 'Seed-Stage SaaS', description: 'Seed-funded SaaS companies needing analytics and fundraising tools', size: '$8B', growthRate: '22%' },
    { name: 'Series A+ Growth', description: 'Growth-stage companies requiring advanced metrics and investor relations', size: '$12B', growthRate: '18%' },
    { name: 'Accelerator Cohorts', description: 'YC, Techstars and other accelerator participants needing unified platform', size: '$1.5B', growthRate: '30%' },
    { name: 'Independent Consultants', description: 'Fractional CFOs and consultants managing multiple startup portfolios', size: '$3B', growthRate: '15%' },
  ],
  channelStrategies: [
    { channel: 'Content Marketing', description: 'Blog posts, founder guides, and investor readiness resources', budget: '$12K/mo', roi: '8.5x' },
    { channel: 'Partnership Network', description: 'Accelerator and VC firm partnerships for distribution', budget: '$8K/mo', roi: '12x' },
    { channel: 'Social & Community', description: 'Founder communities, LinkedIn thought leadership, Twitter/X', budget: '$5K/mo', roi: '6x' },
    { channel: 'Direct Sales', description: 'Outbound sales to warm leads from events and referrals', budget: '$15K/mo', roi: '10x' },
    { channel: 'Paid Acquisition', description: 'Targeted ads on LinkedIn, Google, and startup-focused sites', budget: '$10K/mo', roi: '4x' },
  ],
  phases: [
    {
      phase: 'Phase 1: Foundational (Q3 2026)',
      timeline: 'Jul - Sep 2026',
      focus: 'Build brand awareness and initial user acquisition',
      milestones: ['Launch content marketing engine', 'Partner with 5 accelerators', 'Reach 5,000 MRR milestone', 'Build enterprise feature set'],
    },
    {
      phase: 'Phase 2: Growth (Q4 2026)',
      timeline: 'Oct - Dec 2026',
      focus: 'Scale acquisition channels and expand to enterprise',
      milestones: ['Launch API marketplace', 'Close 3 enterprise deals', 'Hit 10,000 active users', 'Achieve $200K MRR'],
    },
    {
      phase: 'Phase 3: Expansion (H1 2027)',
      timeline: 'Jan - Jun 2027',
      focus: 'International expansion and vertical integration',
      milestones: ['EU market entry', 'Launch mobile app', 'Strategic partnership announcement', 'Reach $500K MRR'],
    },
  ],
}

export interface BusinessModelRecommendation {
  title: string
  description: string
  impact: 'High' | 'Medium' | 'Low'
}

export interface BusinessModelData {
  revenueStreams: { name: string; percentage: number; description: string }[]
  growthScore: number
  riskScore: 'Low' | 'Medium' | 'High'
  recommendations: BusinessModelRecommendation[]
}

export const businessModelData: BusinessModelData = {
  revenueStreams: [
    { name: 'Starter Plan', percentage: 35, description: 'Basic analytics for early-stage founders at $49/mo' },
    { name: 'Professional Plan', percentage: 40, description: 'Full analytics and fundraising tools at $99/mo' },
    { name: 'Enterprise Plan', percentage: 17, description: 'Custom enterprise solutions at $299/mo' },
    { name: 'API Access', percentage: 5, description: 'Developer API access at $0.10/request' },
    { name: 'Professional Services', percentage: 3, description: 'Custom analytics setup and consulting' },
  ],
  growthScore: 84,
  riskScore: 'Low',
  recommendations: [
    { title: 'Expand Enterprise Tier', description: 'Enterprise segment at 17% has growth potential to 30% with SSO/RBAC', impact: 'High' },
    { title: 'Increase API Pricing', description: 'API usage growing 45% MoM — price optimization could boost revenue 20%', impact: 'High' },
    { title: 'Bundle Professional Services', description: 'Package consulting into Pro plan to increase attach rate', impact: 'Medium' },
    { title: 'Introduce Usage-Based Tier', description: 'Pay-as-you-go model could capture price-sensitive SMB segment', impact: 'Medium' },
    { title: 'Geographic Expansion', description: 'EU and APAC markets represent 40% untapped TAM opportunity', impact: 'Low' },
  ],
}

export interface DueDiligenceCategory {
  name: string
  status: 'completed' | 'in-progress' | 'issue'
  items: string[]
}

export interface DueDiligenceData {
  completed: DueDiligenceCategory
  inProgress: DueDiligenceCategory
  issues: DueDiligenceCategory
}

export const dueDiligenceData: DueDiligenceData = {
  completed: {
    name: 'Completed',
    status: 'completed',
    items: [
      'Certificate of Incorporation',
      'Cap table and shareholder registry',
      'Intellectual property assignments',
      'Founder employment agreements',
      'Board consents and minutes',
      'Financial statements (3 years)',
      'Tax returns (3 years)',
      'Bank statements (12 months)',
      'Customer contracts (top 10)',
      'Privacy policy and terms of service',
      'SOC 2 Type I report',
      'Business insurance certificates',
    ],
  },
  inProgress: {
    name: 'In Progress',
    status: 'in-progress',
    items: [
      'Patent application review (2 pending)',
      'Key customer reference calls',
      'Option pool expansion documentation',
    ],
  },
  issues: {
    name: 'Issues',
    status: 'issue',
    items: [
      'Outdated vendor agreements (2019 terms)',

      'Missing trademark registration for logo',
      'Incomplete employment verification for 2 hires',
      'Pending GDPR compliance documentation',
      'Unresolved founder equity vesting schedule',
    ],
  },
}

export interface ResearchTopic {
  id: string
  title: string
  summary: string
  date: string
  source: string
  relevanceScore: number
}

export const researchTopics: ResearchTopic[] = [
  {
    id: 'r1',
    title: 'AI in Startup Analytics: 2026 Market Landscape',
    summary: 'Comprehensive analysis of AI adoption in startup analytics showing 72% of founders now rely on AI tools for decision-making. Key finding: startups using AI analytics raise Series A 40% faster.',
    date: '2026-06-12',
    source: 'CBInsights',
    relevanceScore: 95,
  },
  {
    id: 'r2',
    title: 'VC Investment Trends in Analytics Platforms',
    summary: 'Q2 2026 saw $2.8B invested across analytics platforms, with AI-native startups capturing 65% of deals. Notable: enterprise analytics investing up 38% YoY.',
    date: '2026-06-08',
    source: 'PitchBook',
    relevanceScore: 88,
  },
  {
    id: 'r3',
    title: 'Competitive Pricing Analysis: SaaS Analytics 2026',
    summary: 'Market pricing ranges from $29-$399/mo with median $89/mo for professional tiers. Enterprise tiers average $249/mo. Found correlation between price and perceived value.',
    date: '2026-05-30',
    source: 'Forrester Research',
    relevanceScore: 82,
  },
  {
    id: 'r4',
    title: 'Startup Failure Factors: Analytics Industry Deep Dive',
    summary: 'Analysis of 200 analytics startup failures found top causes: poor product-market fit (42%), insufficient capital (28%), and weak competitive differentiation (22%).',
    date: '2026-05-22',
    source: 'CBInsights',
    relevanceScore: 78,
  },
]

export interface Notification {
  id: string
  title: string
  message: string
  type: 'info' | 'success' | 'warning' | 'error'
  time: string
  read: boolean
}

export const notifications: Notification[] = [
  { id: 'n1', title: 'Revenue milestone', message: 'Monthly revenue crossed $128K — new record!', type: 'success', time: '2 hours ago', read: false },
  { id: 'n2', title: 'Competitor alert', message: 'DataBot AI just raised $120M Series C', type: 'warning', time: '3 hours ago', read: false },
  { id: 'n3', title: 'Investor match found', message: 'Sequoia Capital is a 92% match for your profile', type: 'success', time: '5 hours ago', read: false },
  { id: 'n4', title: 'Pitch deck scored', message: 'AI Fundraising Round scored 87/100', type: 'info', time: '6 hours ago', read: true },
  { id: 'n5', title: 'Burn rate update', message: 'Monthly burn down to $68K — lowest ever', type: 'info', time: '8 hours ago', read: true },
  { id: 'n6', title: 'User milestone', message: 'Surpassed 2,800 active users', type: 'success', time: '12 hours ago', read: true },
  { id: 'n7', title: 'Churn alert', message: 'Churn rate dropped to 2.1% — lowest this year', type: 'success', time: '1 day ago', read: true },
  { id: 'n8', title: 'Team update', message: 'James Kim completed Q3 financial forecast', type: 'info', time: '1 day ago', read: true },
  { id: 'n9', title: 'API usage spike', message: 'API usage up 45% in the last 24 hours', type: 'warning', time: '1 day ago', read: false },
  { id: 'n10', title: 'New feature release', message: 'v2.3 deployed with competitive alerts', type: 'info', time: '2 days ago', read: true },
  { id: 'n11', title: 'Document required', message: 'Due diligence document collection is 60% complete', type: 'warning', time: '2 days ago', read: true },
  { id: 'n12', title: 'Payment received', message: '$12,880 payment from Enterprise client', type: 'success', time: '2 days ago', read: true },
  { id: 'n13', title: 'Market data updated', message: 'Q3 market TAM/SAM/SOM data refreshed', type: 'info', time: '3 days ago', read: true },
  { id: 'n14', title: 'Campaign completed', message: 'Competitor Alert email campaign finished with 8.2% conversion', type: 'success', time: '3 days ago', read: true },
  { id: 'n15', title: 'Valuation report ready', message: 'Weighted average valuation calculated at $12.25M', type: 'info', time: '4 days ago', read: true },
  { id: 'n16', title: 'Security notice', message: 'New login from San Francisco, CA — recognize this?', type: 'error', time: '4 days ago', read: false },
  { id: 'n17', title: 'Research completed', message: 'AI in Startup Analytics report is ready for review', type: 'info', time: '5 days ago', read: true },
  { id: 'n18', title: 'Subscription renewal', message: 'Enterprise plan renews in 14 days', type: 'info', time: '5 days ago', read: true },
  { id: 'n19', title: 'Rate limit warning', message: 'API rate limit at 78% of monthly quota', type: 'warning', time: '6 days ago', read: true },
  { id: 'n20', title: 'Weekly report generated', message: 'Weekly analytics report is ready in your dashboard', type: 'info', time: '6 days ago', read: true },
]

export interface TeamMember {
  id: string
  name: string
  role: string
  email: string
  avatar: string
  status: 'online' | 'offline' | 'away' | 'busy'
}

export const teamMembers: TeamMember[] = [
  { id: 'm1', name: 'Sarah Chen', role: 'CEO & Co-Founder', email: 'sarah@startos.ai', avatar: 'SC', status: 'online' },
  { id: 'm2', name: 'James Kim', role: 'CFO', email: 'james@startos.ai', avatar: 'JK', status: 'online' },
  { id: 'm3', name: 'Emily Watson', role: 'VP of Strategy', email: 'emily@startos.ai', avatar: 'EW', status: 'busy' },
  { id: 'm4', name: 'Alex Rivera', role: 'Head of Research', email: 'alex@startos.ai', avatar: 'AR', status: 'online' },
  { id: 'm5', name: 'Mike Johnson', role: 'Data Science Lead', email: 'mike@startos.ai', avatar: 'MJ', status: 'away' },
  { id: 'm6', name: 'Lisa Park', role: 'Engineering Lead', email: 'lisa@startos.ai', avatar: 'LP', status: 'online' },
  { id: 'm7', name: 'Tom Bradley', role: 'Product Manager', email: 'tom@startos.ai', avatar: 'TB', status: 'offline' },
  { id: 'm8', name: 'Priya Sharma', role: 'Marketing Lead', email: 'priya@startos.ai', avatar: 'PS', status: 'away' },
  { id: 'm9', name: 'Ryan O\'Brien', role: 'Customer Success', email: 'ryan@startos.ai', avatar: 'RO', status: 'online' },
  { id: 'm10', name: 'Nina Patel', role: 'Operations Manager', email: 'nina@startos.ai', avatar: 'NP', status: 'offline' },
]

export interface CompetitorTrackerItem {
  id: string
  name: string
  market: string
  funding: string
  marketShare: number
  growth: string
  trend: 'up' | 'down' | 'flat'
}

export const competitorTrackerData: CompetitorTrackerItem[] = [
  { id: 'ct1', name: 'DataBot AI', market: 'Enterprise AI', funding: '$120M', marketShare: 18, growth: '+12.5%', trend: 'up' },
  { id: 'ct2', name: 'AnalytixPro', market: 'Analytics', funding: '$45M', marketShare: 22, growth: '+8.2%', trend: 'up' },
  { id: 'ct3', name: 'InsightAI', market: 'AI Insights', funding: '$80M', marketShare: 12, growth: '+5.1%', trend: 'up' },
  { id: 'ct4', name: 'PredictHQ', market: 'Forecasting', funding: '$25M', marketShare: 8, growth: '-2.3%', trend: 'down' },
  { id: 'ct5', name: 'MarketLens', market: 'Market Intel', funding: '$60M', marketShare: 10, growth: '+3.7%', trend: 'flat' },
  { id: 'ct6', name: 'CloudAnalytix', market: 'Cloud Analytics', funding: '$200M', marketShare: 15, growth: '+18.4%', trend: 'up' },
  { id: 'ct7', name: 'StrategistAI', market: 'Strategy', funding: '$95M', marketShare: 7, growth: '+9.8%', trend: 'up' },
  { id: 'ct8', name: 'GrowthBot', market: 'Growth Tools', funding: '$8M', marketShare: 2, growth: '-1.5%', trend: 'down' },
]

export interface EmailInboxItem {
  id: string
  from: string
  subject: string
  preview: string
  time: string
  urgent: boolean
}

export const emailInbox: EmailInboxItem[] = [
  { id: 'em1', from: 'Sarah Chen', subject: 'Q3 Forecast Review — please review before board meeting', preview: 'Hi team, attached is the Q3 forecast with updated assumptions based on...', time: '10 min ago', urgent: true },
  { id: 'em2', from: 'Alex Rivera', subject: 'Competitor pricing analysis v3 complete', preview: 'The updated pricing matrix includes DataBot AI and CloudAnalytix...', time: '1 hour ago', urgent: false },
  { id: 'em3', from: 'James Kim', subject: 'Investor update draft for July', preview: 'Here is the draft newsletter for July. Key milestones this month...', time: '2 hours ago', urgent: false },
  { id: 'em4', from: 'Emily Watson', subject: 'Sequoia meeting prep checklist', preview: 'We have the Sequoia call on Friday. Here is the prep checklist...', time: '3 hours ago', urgent: true },
  { id: 'em5', from: 'Mike Johnson', subject: 'Q2 churn analysis deep dive results', preview: 'The churn analysis is complete. Key finding: pricing sensitivity in...', time: '5 hours ago', urgent: false },
  { id: 'em6', from: 'Priya Sharma', subject: 'Marketing campaign Q3 planning', preview: 'Q3 marketing plan is ready for review. Focus on content...', time: '1 day ago', urgent: false },
  { id: 'em7', from: 'Tom Bradley', subject: 'Product roadmap prioritization', preview: 'Feature prioritization for H2 is ready. Top items: enterprise...', time: '1 day ago', urgent: false },
  { id: 'em8', from: 'Lisa Park', subject: 'API v3 deployment announcement', preview: 'API v3 is deployed to staging. New endpoints available for...', time: '2 days ago', urgent: false },
]