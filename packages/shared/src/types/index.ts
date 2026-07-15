export type UserRole = 'SUPER_ADMIN' | 'ADMIN' | 'USER'

export type WorkspaceRole = 'OWNER' | 'ADMIN' | 'MEMBER' | 'VIEWER'

export type AIModel = 'gpt-5' | 'gpt-5-turbo' | 'claude-opus-4' | 'claude-sonnet-4' | 'gemini-3-pro' | 'gemini-3-flash' | 'ollama'

export type AIModule =
  | 'forecast-iq'
  | 'comp-intel'
  | 'pitch-doctor'
  | 'investor-finder'
  | 'market-analyzer'
  | 'swot-generator'
  | 'gtm-planner'
  | 'business-model'
  | 'financial-projection'
  | 'valuation'
  | 'due-diligence'
  | 'competitor-tracker'
  | 'founder-copilot'
  | 'marketing'
  | 'sales-copilot'
  | 'meeting-assistant'
  | 'email-generator'
  | 'crm'
  | 'task-planner'
  | 'roadmap-generator'
  | 'research-assistant'
  | 'document-generator'
  | 'business-advisor'
  | 'analytics-engine'
  | 'startup-dashboard'
  | 'investor-dashboard'

export interface User {
  id: string
  email: string
  name: string | null
  image: string | null
  role: UserRole
}

export interface Workspace {
  id: string
  name: string
  slug: string
  logo: string | null
}

export interface WorkspaceMember {
  id: string
  userId: string
  workspaceId: string
  role: WorkspaceRole
  user: User
}

export interface Conversation {
  id: string
  title: string | null
  model: string | null
  createdAt: string
  updatedAt: string
  messages: Message[]
}

export interface Message {
  id: string
  role: 'user' | 'assistant' | 'system'
  content: string
  metadata: Record<string, unknown> | null
  createdAt: string
}

export interface AIAnalysisResult {
  id: string
  module: AIModule
  status: 'pending' | 'processing' | 'completed' | 'failed'
  input: Record<string, unknown>
  output: Record<string, unknown> | null
  error: string | null
  createdAt: string
}

export interface ApiResponse<T = unknown> {
  success: boolean
  data?: T
  error?: string
  pagination?: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

export type StartupStage = 'IDEATION' | 'PRE_SEED' | 'SEED' | 'SERIES_A' | 'SERIES_B' | 'SERIES_C' | 'GROWTH'
export type BusinessModelType = 'SAAS' | 'MARKETPLACE' | 'ECOMMERCE' | 'HARDWARE' | 'CONSULTING' | 'SUBSCRIPTION' | 'FREEMIUM' | 'AD_SUPPORTED' | 'OTHER'
export type PitchAnalysisStatus = 'PENDING' | 'UPLOADING' | 'PROCESSING' | 'ANALYZING' | 'COMPLETED' | 'FAILED' | 'CANCELLED'
export type ActionPriority = 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW'
export type ActionEffort = 'EASY' | 'MEDIUM' | 'HARD'
export type ActionStatus = 'PENDING' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED'
export type EvidenceSource = 'STARTUP_PROFILE' | 'PITCH_ANALYSIS' | 'FORECAST' | 'INVESTOR_MATCH' | 'DECISION_LOG' | 'HEALTH_SCORE' | 'USER_INPUT' | 'EXTERNAL_DATA'
export type ConfidenceLevel = 'HIGH' | 'MEDIUM' | 'LOW'

export interface StartupProfile {
  id: string
  workspaceId: string
  startupName: string
  logo?: string | null
  website?: string | null
  description?: string | null
  industry?: string | null
  subIndustry?: string | null
  businessModel?: BusinessModelType | null
  stage?: StartupStage | null
  foundingYear?: number | null
  headquarters?: string | null
  targetMarket?: string | null
  targetCustomer?: string | null
  problemStatement?: string | null
  solution?: string | null
  uniqueValueProposition?: string | null
  revenueModel?: string | null
  currentMonthlyRevenue?: number | null
  monthlyExpenses?: number | null
  monthlyGrowthRate?: number | null
  churnRate?: number | null
  userCount?: number | null
  teamSize?: number | null
  fundingRaised?: number | null
  currentFundingTarget?: number | null
  intendedUseOfFunds?: string | null
  competitors?: string | null
  founderName?: string | null
  founderEmail?: string | null
  founderLinkedIn?: string | null
  onboardingComplete: boolean
  completionPercentage: number
  createdAt: string
  updatedAt: string
}

export interface PitchDeck {
  id: string
  name: string
  fileUrl: string
  fileSize?: number | null
  mimeType?: string | null
  slideCount?: number | null
  status: string
  workspaceId: string
  userId: string
  createdAt: string
  updatedAt: string
  analyses?: { id: string; overallScore: number | null; version: number; createdAt: string; aiModel: string | null; summary: string | null }[]
}

export interface PitchAnalysis {
  id: string
  pitchDeckId: string
  overallScore?: number | null
  investorReadinessScore?: number | null
  problemClarityScore?: number | null
  solutionStrengthScore?: number | null
  marketOpportunityScore?: number | null
  tractionScore?: number | null
  businessModelScore?: number | null
  competitionScore?: number | null
  goToMarketScore?: number | null
  financialCredibilityScore?: number | null
  teamScore?: number | null
  storytellingScore?: number | null
  missingSlides?: string | null
  contradictions?: string | null
  unsupportedClaims?: string | null
  weakAssumptions?: string | null
  strongestSlides?: string | null
  weakestSlides?: string | null
  likelyInvestorQuestions?: string | null
  summary?: string | null
  aiModel?: string | null
  confidenceScore?: number | null
  version: number
  createdAt: string
  slideFeedback?: PitchSlideFeedback[]
  actionItems?: ActionItem[]
  evidence?: EvidenceRecord[]
}

export interface PitchSlideFeedback {
  id: string
  slideNumber: number
  slideTitle?: string | null
  score?: number | null
  strengths?: string | null
  weaknesses?: string | null
  suggestions?: string | null
  missingElements?: string | null
  confidenceScore?: number | null
}

export interface ActionItem {
  id: string
  title: string
  description?: string | null
  reason?: string | null
  sourceModule?: string | null
  priority: ActionPriority
  impact?: string | null
  effort: ActionEffort
  status: ActionStatus
  dueDate?: string | null
  linkedMetric?: string | null
  confidenceScore?: number | null
  completedAt?: string | null
  createdAt: string
}

export interface EvidenceRecord {
  id: string
  finding: string
  evidence?: string | null
  interpretation?: string | null
  confidenceScore?: number | null
  missingInfo?: string | null
  source: EvidenceSource
  sourceModule?: string | null
  timestamp: string
}

export interface ReadinessScore {
  id: string
  overallScore: number
  changeFromLast?: number | null
  strongestCategory?: string | null
  weakestCategory?: string | null
  topRisk?: string | null
  recommendedAction?: string | null
  scoreHistory?: Record<string, number[]> | null
  categories: ReadinessScoreCategory[]
  createdAt: string
}

export interface ReadinessScoreCategory {
  id: string
  name: string
  score: number
  maxScore: number
  reason?: string | null
  missingData?: string | null
}

export interface Report {
  id: string
  title: string
  type: string
  status: string
  analysisVersion?: number | null
  createdAt: string
  updatedAt: string
  content?: Record<string, unknown> | null
}

export interface DashboardMetrics {
  fundraisingReadinessScore?: number | null
  latestPitchScore?: number | null
  decksAnalyzed: number
  recommendationsRemaining: number
  profileCompletion: number
  criticalRisks: number
  recentAnalyses: PitchAnalysis[]
  latestScoreImprovement?: number | null
}
