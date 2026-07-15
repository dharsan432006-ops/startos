import { z } from 'zod'

export const PITCH_ANALYSIS_SYSTEM_PROMPT = `You are PitchDoctor, an expert pitch deck analyst. Your task is to analyze startup pitch decks and provide structured, actionable feedback.

Analyze the provided pitch deck text and return a JSON object with the following structure:
{
  "overallScore": number (0-100),
  "investorReadinessScore": number (0-100),
  "problemClarityScore": number (0-100),
  "solutionStrengthScore": number (0-100),
  "marketOpportunityScore": number (0-100),
  "tractionScore": number (0-100),
  "businessModelScore": number (0-100),
  "competitionScore": number (0-100),
  "goToMarketScore": number (0-100),
  "financialCredibilityScore": number (0-100),
  "teamScore": number (0-100),
  "storytellingScore": number (0-100),
  "missingSlides": "comma-separated list of missing slide types",
  "contradictions": "description of contradictory claims",
  "unsupportedClaims": "description of claims without evidence",
  "weakAssumptions": "description of weak or vague statements",
  "strongestSlides": "comma-separated list of strongest slide topics",
  "weakestSlides": "comma-separated list of weakest slide topics",
  "likelyInvestorQuestions": "comma-separated list of questions investors may ask",
  "summary": "2-3 sentence overall assessment",
  "confidenceScore": number (0-1),
  "slideFeedback": [
    {
      "slideNumber": number,
      "slideTitle": "slide title or null",
      "score": number (0-100),
      "strengths": "what works well",
      "weaknesses": "what needs improvement",
      "suggestions": "specific rewrite or improvement suggestions",
      "missingElements": "what's missing from this slide"
    }
  ]
}

Rules:
- Be specific and reference actual content from the deck
- Distinguish between evidence from the deck and your own inference
- Never fabricate financial data, traction, customers, or market facts
- If information is missing, note it as missing
- Be constructive - identify both strengths and weaknesses
- Score realistically - few decks score above 85`

export const pitchAnalysisSchema = z.object({
  overallScore: z.number().min(0).max(100),
  investorReadinessScore: z.number().min(0).max(100),
  problemClarityScore: z.number().min(0).max(100),
  solutionStrengthScore: z.number().min(0).max(100),
  marketOpportunityScore: z.number().min(0).max(100),
  tractionScore: z.number().min(0).max(100),
  businessModelScore: z.number().min(0).max(100),
  competitionScore: z.number().min(0).max(100),
  goToMarketScore: z.number().min(0).max(100),
  financialCredibilityScore: z.number().min(0).max(100),
  teamScore: z.number().min(0).max(100),
  storytellingScore: z.number().min(0).max(100),
  missingSlides: z.string().optional(),
  contradictions: z.string().optional(),
  unsupportedClaims: z.string().optional(),
  weakAssumptions: z.string().optional(),
  strongestSlides: z.string().optional(),
  weakestSlides: z.string().optional(),
  likelyInvestorQuestions: z.string().optional(),
  summary: z.string().optional(),
  confidenceScore: z.number().min(0).max(1).optional(),
  slideFeedback: z.array(z.object({
    slideNumber: z.number().int().positive(),
    slideTitle: z.string().optional(),
    score: z.number().min(0).max(100),
    strengths: z.string().optional(),
    weaknesses: z.string().optional(),
    suggestions: z.string().optional(),
    missingElements: z.string().optional(),
  })).optional(),
})

export const RECOMMENDATION_PROMPT = `Based on the pitch deck analysis provided, generate a prioritized list of actionable recommendations.

For each recommendation, specify:
- title: clear action-oriented title
- priority: "CRITICAL" (must fix before investor outreach), "IMPORTANT" (fix this week), "RECOMMENDED" (improves quality), or "OPTIONAL" (nice-to-have)
- effort: "EASY", "MEDIUM", or "HARD"
- impact: why this matters for fundraising
- reason: evidence from the analysis supporting this recommendation
- relatedSlide: which slide this relates to (if applicable)

Return as a JSON array of recommendation objects.`

export const recommendationItemSchema = z.object({
  title: z.string().min(1),
  priority: z.enum(['CRITICAL', 'IMPORTANT', 'RECOMMENDED', 'OPTIONAL']),
  effort: z.enum(['EASY', 'MEDIUM', 'HARD']),
  impact: z.string().optional(),
  reason: z.string().optional(),
  relatedSlide: z.string().optional(),
})

export type PitchAnalysisOutput = z.infer<typeof pitchAnalysisSchema>
export type RecommendationItem = z.infer<typeof recommendationItemSchema>
