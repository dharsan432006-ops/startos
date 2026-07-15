export const AI_MODULES: { id: string; name: string; description: string }[] = [
  { id: 'forecast-iq', name: 'ForecastIQ', description: 'Predict startup growth with AI-powered forecasting' },
  { id: 'comp-intel', name: 'CompIntel', description: 'Real-time competitive intelligence' },
  { id: 'pitch-doctor', name: 'PitchDoctor', description: 'AI-powered pitch deck analysis' },
  { id: 'investor-finder', name: 'Investor Finder', description: 'Match with the right investors' },
  { id: 'market-analyzer', name: 'Market Analyzer', description: 'Deep market analysis' },
  { id: 'swot-generator', name: 'SWOT Generator', description: 'AI-powered SWOT analysis' },
  { id: 'gtm-planner', name: 'GTM Planner', description: 'Go-to-market strategy generation' },
  { id: 'business-model', name: 'Business Model Analyzer', description: 'Revenue stream analysis' },
  { id: 'financial-projection', name: 'Financial Projection AI', description: '3-statement financial models' },
  { id: 'valuation', name: 'Startup Valuation AI', description: 'Multiple valuation methods' },
  { id: 'due-diligence', name: 'AI Due Diligence', description: 'Automated due diligence reports' },
  { id: 'competitor-tracker', name: 'Competitor Tracker', description: 'Ongoing competitor monitoring' },
  { id: 'founder-copilot', name: 'Founder Copilot', description: 'Daily suggestions and planning' },
  { id: 'marketing', name: 'Marketing AI', description: 'Campaign generation and SEO' },
  { id: 'sales-copilot', name: 'Sales Copilot', description: 'Sales scripts and lead scoring' },
  { id: 'meeting-assistant', name: 'AI Meeting Assistant', description: 'Transcription and summaries' },
  { id: 'email-generator', name: 'AI Email Generator', description: 'Cold and investor emails' },
  { id: 'crm', name: 'AI CRM', description: 'Contact management and pipeline' },
  { id: 'task-planner', name: 'AI Task Planner', description: 'Smart task creation' },
  { id: 'roadmap-generator', name: 'AI Roadmap Generator', description: 'Strategic roadmap creation' },
  { id: 'research-assistant', name: 'AI Research Assistant', description: 'Web research and reports' },
  { id: 'document-generator', name: 'Document Generator', description: 'Business plans and reports' },
  { id: 'business-advisor', name: 'AI Business Advisor', description: 'Strategic advice' },
  { id: 'analytics-engine', name: 'Analytics Engine', description: 'Custom dashboards' },
  { id: 'startup-dashboard', name: 'Startup Dashboard', description: 'Overall startup health' },
  { id: 'investor-dashboard', name: 'Investor Dashboard', description: 'Investor-specific metrics' },
]

export const SUBSCRIPTION_PLANS = [
  { id: 'free', name: 'Free', price: 0, features: ['3 team members', '5 AI modules', 'Basic analytics'] },
  { id: 'starter', name: 'Starter', price: 29, features: ['3 team members', '5 AI modules', 'Basic analytics'] },
  { id: 'pro', name: 'Pro', price: 99, features: ['15 team members', 'All AI modules', 'Advanced analytics'] },
  { id: 'enterprise', name: 'Enterprise', price: 299, features: ['Unlimited', 'All AI modules', 'Enterprise analytics'] },
]

export const PAGINATION_DEFAULTS = {
  page: 1,
  limit: 20,
  maxLimit: 100,
}
