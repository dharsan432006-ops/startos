import { prisma } from '@startos/database'

const DEMO_WORKSPACE_SLUG = 'demo-startup'
const DEMO_WORKSPACE_NAME = 'Demo Startup'
const DEMO_USER_EMAIL = 'demo@startos.local'
const DEMO_USER_NAME = 'Demo Founder'

export async function ensureDemoWorkspace(): Promise<string> {
  let demoUser = await prisma.user.findUnique({ where: { email: DEMO_USER_EMAIL } })
  if (!demoUser) {
    demoUser = await prisma.user.create({
      data: {
        email: DEMO_USER_EMAIL,
        name: DEMO_USER_NAME,
      },
    })
  }

  let demoWorkspace = await prisma.workspace.findUnique({ where: { slug: DEMO_WORKSPACE_SLUG } })
  if (!demoWorkspace) {
    demoWorkspace = await prisma.workspace.create({
      data: {
        name: DEMO_WORKSPACE_NAME,
        slug: DEMO_WORKSPACE_SLUG,
        isDemo: true,
      },
    })

    await prisma.workspaceMember.create({
      data: {
        workspaceId: demoWorkspace.id,
        userId: demoUser.id,
        role: 'OWNER',
      },
    })
  }

  if (!demoWorkspace) {
    throw new Error('Failed to create demo workspace')
  }

  return demoWorkspace.id
}

export async function seedDemoData(): Promise<string> {
  const workspaceId = await ensureDemoWorkspace()

  const existingProfile = await prisma.startupProfile.findUnique({
    where: { workspaceId },
  })

  if (existingProfile) {
    return workspaceId
  }

  await prisma.startupProfile.create({
    data: {
      workspaceId,
      startupName: 'NovaFlow',
      industry: 'Enterprise SaaS',
      description: 'NovaFlow is an AI-powered workflow automation platform for mid-market companies. We help teams reduce manual data entry by 80% through intelligent document processing and smart routing.',
      stage: 'PRE_SEED',
      foundedYear: 2024,
      location: 'San Francisco, CA',
      businessModel: 'SAAS',
      targetCustomer: 'Mid-market companies (50-500 employees) in finance and operations',
      pricingModel: 'Per-seat subscription ($49/user/month)',
      teamSize: 4,
      monthlyRevenue: 0,
      monthlyExpenses: 32000,
      growthRate: 0,
      customerCount: 0,
      fundingRaised: 50000,
      currentFundingTarget: 500000,
      competitors: 'Zapier, Make (formerly Integromat), UiPath, Automation Anywhere',
      tractionMetrics: '3 beta customers signed for Q2 2025, waitlist of 12 companies, $50K raised from angels',
      founderGoals: 'Achieve 10 paying customers, reach $5K MRR, close seed round by Q3 2025',
      onboardingComplete: true,
      completionPercentage: 72,
    },
  })

  const pitchDeck = await prisma.pitchDeck.create({
    data: {
      name: 'NovaFlow Pitch Deck v1.0.pdf',
      fileUrl: '/uploads/demo/novaflow-pitch-deck.pdf',
      fileSize: 2450000,
      mimeType: 'application/pdf',
      slideCount: 12,
      status: 'COMPLETED',
      workspaceId,
      userId: (await prisma.user.findUnique({ where: { email: DEMO_USER_EMAIL } }))!.id,
    },
  })

  const analysis = await prisma.pitchAnalysis.create({
    data: {
      pitchDeckId: pitchDeck.id,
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
      aiModel: 'demo',
      confidenceScore: 0.75,
      version: 1,
    },
  })

  await prisma.pitchSlideFeedback.createMany({
    data: [
      { pitchAnalysisId: analysis.id, slideNumber: 1, slideTitle: 'Title Slide', score: 85, strengths: 'Clear logo, tagline, and founder names', weaknesses: 'No contact info or meeting purpose', suggestions: 'Add email and meeting goal' },
      { pitchAnalysisId: analysis.id, slideNumber: 2, slideTitle: 'Problem', score: 82, strengths: 'Relatable pain point with specific statistics', weaknesses: 'Could be more concise', suggestions: 'One clear stat instead of three' },
      { pitchAnalysisId: analysis.id, slideNumber: 3, slideTitle: 'Solution', score: 78, strengths: 'Clear value proposition', weaknesses: 'No product screenshots', suggestions: 'Add UI mockup or demo GIF' },
      { pitchAnalysisId: analysis.id, slideNumber: 4, slideTitle: 'Market Size', score: 70, strengths: 'TAM shown with credible source', weaknesses: 'No SAM/SOM breakdown', suggestions: 'Add bottom-up calculation' },
      { pitchAnalysisId: analysis.id, slideNumber: 5, slideTitle: 'Product', score: 75, strengths: 'Feature list covers key differentiators', weaknesses: 'No user flow or architecture', suggestions: 'Show user journey map' },
      { pitchAnalysisId: analysis.id, slideNumber: 6, slideTitle: 'Traction', score: 45, strengths: 'Named beta customers', weaknesses: 'No revenue or usage metrics', suggestions: 'Add any metric, even if small' },
      { pitchAnalysisId: analysis.id, slideNumber: 7, slideTitle: 'Business Model', score: 65, strengths: 'Pricing clearly stated', weaknesses: 'No unit economics', suggestions: 'Add CAC, LTV, gross margin estimates' },
      { pitchAnalysisId: analysis.id, slideNumber: 8, slideTitle: 'Competition', score: 55, strengths: 'Competition matrix included', weaknesses: 'Weak differentiation claims', suggestions: 'Add specific competitive advantages' },
      { pitchAnalysisId: analysis.id, slideNumber: 9, slideTitle: 'Team', score: 85, strengths: 'Strong relevant experience', weaknesses: 'No advisor names', suggestions: 'Add key advisors if any' },
      { pitchAnalysisId: analysis.id, slideNumber: 10, slideTitle: 'Financials', score: 40, strengths: 'Revenue projection shown', weaknesses: 'No expense breakdown or assumptions', suggestions: 'Add 3-year model with key assumptions' },
      { pitchAnalysisId: analysis.id, slideNumber: 11, slideTitle: 'Use of Funds', score: 50, strengths: 'Allocation shown as percentages', weaknesses: 'No specific milestones per category', suggestions: 'Add milestones tied to funding use' },
      { pitchAnalysisId: analysis.id, slideNumber: 12, slideTitle: 'Contact', score: 90, strengths: 'All contact info present', weaknesses: 'No calendar link', suggestions: 'Add Calendly or meeting link' },
    ],
  })

  await prisma.actionItem.createMany({
    data: [
      { workspaceId, title: 'Add detailed financial projections', priority: 'CRITICAL', effort: 'MEDIUM', impact: 'Builds investor confidence in your understanding of unit economics', status: 'PENDING', pitchAnalysisId: analysis.id },
      { workspaceId, title: 'Include traction metrics', priority: 'CRITICAL', effort: 'HARD', impact: 'Social proof that the business model works', status: 'PENDING', pitchAnalysisId: analysis.id },
      { workspaceId, title: 'Develop a go-to-market strategy slide', priority: 'CRITICAL', effort: 'MEDIUM', impact: 'Shows investors you have a realistic path to revenue', status: 'PENDING', pitchAnalysisId: analysis.id },
      { workspaceId, title: 'Add competitive landscape analysis', priority: 'HIGH', effort: 'EASY', impact: 'Demonstrates market awareness and positioning strategy', status: 'PENDING', pitchAnalysisId: analysis.id },
      { workspaceId, title: 'Strengthen the Use of Funds section', priority: 'HIGH', effort: 'EASY', impact: 'Shows you have thought through capital allocation', status: 'PENDING', pitchAnalysisId: analysis.id },
      { workspaceId, title: 'Complete your Startup Profile', priority: 'MEDIUM', effort: 'EASY', impact: 'Enables more accurate AI analysis across all modules', status: 'COMPLETED', pitchAnalysisId: analysis.id },
    ],
  })

  await prisma.healthScore.create({
    data: {
      workspaceId,
      overallScore: 68,
      changeFromLast: null,
      strongestCategory: 'Team Strength',
      weakestCategory: 'Traction',
      topRisk: 'Weakest area: Traction',
      recommendedAction: 'Focus on improving: Traction, Financial Health, Competitive Differentiation',
      scoreHistory: { scores: [{ date: new Date().toISOString(), score: 68 }] },
      categories: {
        create: [
          { name: 'Pitch Quality', score: 72, maxScore: 100, reason: 'Based on pitch deck analysis' },
          { name: 'Market Clarity', score: 70, maxScore: 100, reason: 'Based on startup profile data' },
          { name: 'Problem-Solution Fit', score: 75, maxScore: 100, reason: 'Based on pitch deck analysis' },
          { name: 'Traction', score: 20, maxScore: 100, reason: 'Based on startup profile data' },
          { name: 'Financial Health', score: 35, maxScore: 100, reason: 'Based on startup profile data' },
          { name: 'Team Strength', score: 80, maxScore: 100, reason: 'Based on startup profile data' },
          { name: 'Competitive Differentiation', score: 55, maxScore: 100, reason: 'Based on pitch deck analysis' },
          { name: 'Investor Fit', score: 60, maxScore: 100, reason: 'Based on startup profile data' },
          { name: 'Data-Room Completeness', score: 72, maxScore: 100, reason: 'Based on startup profile data' },
          { name: 'Fundraising Preparedness', score: 65, maxScore: 100, reason: 'Based on startup profile data' },
        ],
      },
    },
  })

  await prisma.investor.createMany({
    data: [
      { name: 'Sequoia Capital', description: 'Early-stage VC focused on enterprise SaaS', focus: 'Enterprise SaaS, AI/ML', stage: 'SEED,SERIES_A', checkSize: '$500K-$2M', location: 'Menlo Park, CA', preferredBusinessModel: 'SAAS', dataSource: 'demo', verified: false },
      { name: 'Y Combinator', description: 'Seed-stage accelerator and investor', focus: 'All stages, broad technology', stage: 'PRE_SEED,SEED', checkSize: '$125K-$500K', location: 'Mountain View, CA', preferredBusinessModel: 'SAAS,MARKETPLACE', dataSource: 'demo', verified: false },
      { name: 'a16z', description: 'Multi-stage VC with strong enterprise focus', focus: 'Enterprise, Consumer, Fintech, Bio', stage: 'SEED,SERIES_A,SERIES_B', checkSize: '$1M-$10M', location: 'Menlo Park, CA', preferredBusinessModel: 'SAAS,SUBSCRIPTION', dataSource: 'demo', verified: false },
    ],
  })

  return workspaceId
}

export async function resetDemoData(): Promise<string> {
  const workspace = await prisma.workspace.findUnique({ where: { slug: DEMO_WORKSPACE_SLUG } })

  if (!workspace) {
    return seedDemoData()
  }

  await prisma.healthScoreCategory.deleteMany({
    where: { healthScore: { workspaceId: workspace.id } },
  })
  await prisma.healthScore.deleteMany({ where: { workspaceId: workspace.id } })
  await prisma.actionItem.deleteMany({ where: { workspaceId: workspace.id } })
  await prisma.pitchSlideFeedback.deleteMany({
    where: { pitchAnalysis: { pitchDeck: { workspaceId: workspace.id } } },
  })
  await prisma.pitchAnalysis.deleteMany({
    where: { pitchDeck: { workspaceId: workspace.id } },
  })
  await prisma.pitchDeck.deleteMany({ where: { workspaceId: workspace.id } })
  await prisma.startupProfile.deleteMany({ where: { workspaceId: workspace.id } })

  return seedDemoData()
}

export async function getDemoWorkspaceStatus(): Promise<boolean> {
  const workspace = await prisma.workspace.findUnique({ where: { slug: DEMO_WORKSPACE_SLUG } })
  return !!workspace
}
