import { z } from 'zod'

export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
})

export const registerSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
})

export const workspaceSchema = z.object({
  name: z.string().min(2, 'Workspace name must be at least 2 characters'),
  slug: z.string().min(2).max(50).regex(/^[a-z0-9-]+$/, 'Only lowercase letters, numbers, and hyphens'),
})

export const conversationSchema = z.object({
  title: z.string().optional(),
  model: z.string().optional(),
})

export const messageSchema = z.object({
  role: z.enum(['user', 'assistant', 'system']),
  content: z.string().min(1, 'Message cannot be empty'),
})

export const aiAnalysisSchema = z.object({
  module: z.string(),
  input: z.record(z.unknown()),
})

export const paginationSchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(20),
})

export const startupStageEnum = z.enum(['IDEATION', 'PRE_SEED', 'SEED', 'SERIES_A', 'SERIES_B', 'SERIES_C', 'GROWTH'])
export const businessModelTypeEnum = z.enum(['SAAS', 'MARKETPLACE', 'ECOMMERCE', 'HARDWARE', 'CONSULTING', 'SUBSCRIPTION', 'FREEMIUM', 'AD_SUPPORTED', 'OTHER'])

export const startupProfileSchema = z.object({
  startupName: z.string().min(1, 'Startup name is required'),
  logo: z.string().optional(),
  website: z.string().url().optional().or(z.literal('')),
  description: z.string().optional(),
  industry: z.string().optional(),
  subIndustry: z.string().optional(),
  businessModel: businessModelTypeEnum.optional(),
  stage: startupStageEnum.optional(),
  foundingYear: z.number().int().min(1900).max(2030).optional(),
  headquarters: z.string().optional(),
  targetMarket: z.string().optional(),
  targetCustomer: z.string().optional(),
  problemStatement: z.string().optional(),
  solution: z.string().optional(),
  uniqueValueProposition: z.string().optional(),
  revenueModel: z.string().optional(),
  currentMonthlyRevenue: z.number().min(0).optional(),
  monthlyExpenses: z.number().min(0).optional(),
  monthlyGrowthRate: z.number().min(-100).max(1000).optional(),
  churnRate: z.number().min(0).max(100).optional(),
  userCount: z.number().int().min(0).optional(),
  teamSize: z.number().int().min(0).optional(),
  fundingRaised: z.number().min(0).optional(),
  currentFundingTarget: z.number().min(0).optional(),
  intendedUseOfFunds: z.string().optional(),
  competitors: z.string().optional(),
  founderName: z.string().optional(),
  founderEmail: z.string().email().optional().or(z.literal('')),
  founderLinkedIn: z.string().optional(),
})

export const startupProfileUpdateSchema = startupProfileSchema.partial()

export const pitchDeckUploadSchema = z.object({
  fileSize: z.number().int().positive(),
  mimeType: z.string(),
  slideCount: z.number().int().positive().optional(),
})

export const pitchAnalysisStatusEnum = z.enum(['PENDING', 'UPLOADING', 'PROCESSING', 'ANALYZING', 'COMPLETED', 'FAILED', 'CANCELLED'])

export const actionPriorityEnum = z.enum(['CRITICAL', 'HIGH', 'MEDIUM', 'LOW'])
export const actionEffortEnum = z.enum(['EASY', 'MEDIUM', 'HARD'])
export const actionStatusEnum = z.enum(['PENDING', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED'])
export const evidenceSourceEnum = z.enum(['STARTUP_PROFILE', 'PITCH_ANALYSIS', 'FORECAST', 'INVESTOR_MATCH', 'DECISION_LOG', 'HEALTH_SCORE', 'USER_INPUT', 'EXTERNAL_DATA'])

export const actionItemSchema = z.object({
  title: z.string().min(1),
  description: z.string().optional(),
  reason: z.string().optional(),
  priority: actionPriorityEnum,
  impact: z.string().optional(),
  effort: actionEffortEnum,
  status: actionStatusEnum.default('PENDING'),
  evidenceSource: evidenceSourceEnum.optional(),
  relatedSlide: z.string().optional(),
  relatedProfileField: z.string().optional(),
})

export const readinessScoreSchema = z.object({
  overallScore: z.number().min(0).max(100),
  pitchQuality: z.number().min(0).max(100).optional(),
  marketClarity: z.number().min(0).max(100).optional(),
  problemSolutionFit: z.number().min(0).max(100).optional(),
  traction: z.number().min(0).max(100).optional(),
  financialHealth: z.number().min(0).max(100).optional(),
  teamStrength: z.number().min(0).max(100).optional(),
  competitiveDifferentiation: z.number().min(0).max(100).optional(),
  investorFit: z.number().min(0).max(100).optional(),
  dataRoomCompleteness: z.number().min(0).max(100).optional(),
  fundraisingPreparedness: z.number().min(0).max(100).optional(),
  confidenceLevel: z.enum(['HIGH', 'MEDIUM', 'LOW']),
  missingDataPenalty: z.number().min(0).max(100).default(0),
  strengths: z.array(z.string()).optional(),
  criticalGaps: z.array(z.string()).optional(),
})

export const reportSchema = z.object({
  title: z.string().min(1),
  type: z.string(),
  pitchAnalysisId: z.string().optional(),
  includeCoverPage: z.boolean().default(true),
  includeSlideFeedback: z.boolean().default(true),
  includeActionPlan: z.boolean().default(true),
})

export const slideFeedbackSchema = z.object({
  slideNumber: z.number().int().positive(),
  slideTitle: z.string().optional(),
  score: z.number().min(0).max(100).optional(),
  strengths: z.string().optional(),
  weaknesses: z.string().optional(),
  suggestions: z.string().optional(),
  missingElements: z.string().optional(),
})
