import type { AICompletionRequest, AICompletionResponse, DemoScenario } from '../types'

const DEMO_ANALYSIS_TEMPLATE = {
  overallScore: 72,
  investorReadinessScore: 68,
  problemClarityScore: 78,
  solutionStrengthScore: 75,
  marketOpportunityScore: 70,
  tractionScore: 45,
  businessModelScore: 65,
  competitionScore: 60,
  goToMarketScore: 55,
  financialCredibilityScore: 50,
  teamScore: 80,
  storytellingScore: 75,
  missingSlides: 'Financial Projections, Competitive Landscape, Use of Funds',
  contradictions: 'Claims large market but no go-to-market strategy',
  unsupportedClaims: '"We have no competitors" despite operating in a crowded space',
  weakAssumptions: 'Assumes 10% weekly growth without clear acquisition channels',
  strongestSlides: 'Problem, Solution, Team',
  weakestSlides: 'Financials, Competition, Go-to-Market',
  likelyInvestorQuestions: 'What is your customer acquisition cost? How do you plan to spend the funding? What is your defensibility against competitors?',
  summary: 'The deck has a compelling problem-solution narrative and a strong team background, but lacks credible financial projections and a clear go-to-market strategy. The traction section needs concrete metrics.',
  confidenceScore: 0.75,
  isDemo: true,
}

const DEMO_SCORE_TEMPLATE = {
  overallScore: 72,
  categories: [
    { name: 'Pitch Quality', score: 75, maxScore: 100, reason: 'Strong narrative but missing financial details' },
    { name: 'Market Clarity', score: 70, maxScore: 100, reason: 'Market size is defined but TAM/SAM/SOM breakdown is unclear' },
    { name: 'Problem-Solution Fit', score: 78, maxScore: 100, reason: 'Clear problem statement with compelling solution' },
    { name: 'Traction', score: 45, maxScore: 100, reason: 'Limited traction evidence - no revenue or user metrics' },
    { name: 'Financial Health', score: 50, maxScore: 100, reason: 'No financial projections or unit economics' },
    { name: 'Team Strength', score: 80, maxScore: 100, reason: 'Experienced team with relevant domain expertise' },
    { name: 'Competitive Differentiation', score: 60, maxScore: 100, reason: 'Some differentiation but unclear defensibility' },
    { name: 'Investor Fit', score: 55, maxScore: 100, reason: 'Ask amount not aligned with typical seed rounds in this space' },
    { name: 'Data-Room Completeness', score: 45, maxScore: 100, reason: 'Missing financial model, cap table, and competitive analysis' },
    { name: 'Fundraising Preparedness', score: 65, maxScore: 100, reason: 'Basic preparation but no investor target list or outreach plan' },
  ],
  confidenceLevel: 'MEDIUM',
  missingDataPenalty: 15,
  strengths: ['Clear problem statement', 'Strong team background', 'Compelling solution narrative'],
  criticalGaps: ['No financial projections', 'Weak traction evidence', 'Unclear go-to-market strategy'],
  isDemo: true,
}

const DEMO_RECOMMENDATIONS = [
  {
    title: 'Add detailed financial projections',
    priority: 'CRITICAL',
    effort: 'MEDIUM',
    impact: 'Builds investor confidence in your understanding of unit economics',
    reason: 'Investors expect to see 3-5 year financial projections with clear assumptions',
  },
  {
    title: 'Include traction metrics',
    priority: 'CRITICAL',
    effort: 'HARD',
    impact: 'Social proof that the business model works',
    reason: 'Traction is the strongest signal for early-stage investment decisions',
  },
  {
    title: 'Develop a go-to-market strategy slide',
    priority: 'CRITICAL',
    effort: 'MEDIUM',
    impact: 'Shows investors you have a realistic path to revenue',
    reason: 'A great product without distribution strategy is a common failure pattern',
  },
  {
    title: 'Add competitive landscape analysis',
    priority: 'IMPORTANT',
    effort: 'EASY',
    impact: 'Demonstrates market awareness and positioning strategy',
    reason: 'Investors need to understand why you will win against alternatives',
  },
  {
    title: 'Strengthen the Use of Funds section',
    priority: 'IMPORTANT',
    effort: 'EASY',
    impact: 'Shows you have thought through capital allocation',
    reason: 'Unclear use of funds is one of the top reasons investors pass',
  },
  {
    title: 'Complete your Startup Profile',
    priority: 'RECOMMENDED',
    effort: 'EASY',
    impact: 'Enables more accurate AI analysis across all modules',
    reason: 'Missing profile data reduces the accuracy of all subsequent analysis',
  },
]

const DEMO_INVESTOR_QUESTIONS = [
  'What is your customer acquisition cost and how does it compare to industry benchmarks?',
  'How will you use the funding specifically over the next 18 months?',
  "What is your defensibility against well-funded competitors entering this space?",
  'What milestones will this funding get you to?',
  'What is your current burn rate and how much runway do you have?',
  'Who are your current customers and what is your retention rate?',
  'What is your pricing strategy and how did you arrive at it?',
  'What is the background of your founding team and why are you the right people to solve this?',
]

export class DemoAIAgent {
  async complete(request: AICompletionRequest): Promise<AICompletionResponse> {
    const scenario = this.detectScenario(request)
    const content = this.generateResponse(scenario)
    return { content, usage: { promptTokens: 0, completionTokens: 0, totalTokens: 0 } }
  }

  async *stream(request: AICompletionRequest): AsyncGenerator<string> {
    const scenario = this.detectScenario(request)
    const content = this.generateResponse(scenario)
    for (const char of content) {
      yield char
      await new Promise((r) => setTimeout(r, 15))
    }
  }

  private detectScenario(request: AICompletionRequest): DemoScenario {
    const lastMessage = request.messages[request.messages.length - 1]?.content.toLowerCase() || ''
    const systemMessage = request.messages.find((m) => m.role === 'system')?.content.toLowerCase() || ''

    if (systemMessage.includes('pitch') && systemMessage.includes('analysis')) {
      return { type: 'pitch-analysis' }
    }
    if (systemMessage.includes('readiness') || systemMessage.includes('score')) {
      return { type: 'readiness-score' }
    }
    if (systemMessage.includes('recommendation') || systemMessage.includes('action')) {
      return { type: 'recommendations' }
    }
    if (systemMessage.includes('investor question') || lastMessage.includes('question')) {
      return { type: 'investor-questions' }
    }
    return { type: 'general' }
  }

  private generateResponse(scenario: DemoScenario): string {
    switch (scenario.type) {
      case 'pitch-analysis':
        return JSON.stringify(DEMO_ANALYSIS_TEMPLATE)
      case 'readiness-score':
        return JSON.stringify(DEMO_SCORE_TEMPLATE)
      case 'recommendations':
        return JSON.stringify(DEMO_RECOMMENDATIONS)
      case 'investor-questions':
        return JSON.stringify(DEMO_INVESTOR_QUESTIONS)
      default:
        return JSON.stringify({
          message: 'This is a demo response. Connect an AI provider (Ollama or Google Gemini) for real analysis.',
          isDemo: true,
        })
    }
  }
}
