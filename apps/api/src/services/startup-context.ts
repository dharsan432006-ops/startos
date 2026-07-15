import { prisma } from '@startos/database'
import type { StartupProfile } from '@prisma/client'

interface NormalizedProfile {
  startupName: string
  website: string | null
  description: string | null
  industry: string | null
  stage: string
  businessModel: string
  foundingYear: number | null
  headquarters: string | null
  targetMarket: string | null
  targetCustomer: string | null
  problemStatement: string | null
  solution: string | null
  uniqueValueProposition: string | null
  revenueModel: string | null
  currentMonthlyRevenue: number | null
  monthlyExpenses: number | null
  monthlyGrowthRate: number | null
  churnRate: number | null
  userCount: number | null
  teamSize: number | null
  fundingRaised: number | null
  currentFundingTarget: number | null
  intendedUseOfFunds: string | null
  competitors: string | null
  founderName: string | null
  founderEmail: string | null
  completionPercentage: number
  onboardingComplete: boolean
}

const COMPLETION_FIELDS: (keyof NormalizedProfile)[] = [
  'startupName', 'description', 'industry', 'stage', 'businessModel',
  'foundingYear', 'headquarters', 'targetMarket', 'targetCustomer',
  'problemStatement', 'solution', 'uniqueValueProposition', 'revenueModel',
  'currentMonthlyRevenue', 'monthlyExpenses', 'monthlyGrowthRate',
  'churnRate', 'userCount', 'teamSize', 'fundingRaised',
  'currentFundingTarget', 'intendedUseOfFunds', 'competitors',
  'founderName',
]

function calculateCompletion(profile: Partial<StartupProfile>): number {
  const filled = COMPLETION_FIELDS.filter((field) => {
    const val = (profile as Record<string, unknown>)[field]
    return val !== null && val !== undefined && val !== ''
  }).length
  return Math.round((filled / COMPLETION_FIELDS.length) * 100)
}

export async function getStartupContext(workspaceId: string): Promise<{
  profile: NormalizedProfile | null
  exists: boolean
}> {
  const profile = await prisma.startupProfile.findUnique({
    where: { workspaceId },
  })

  if (!profile) {
    return { profile: null, exists: false }
  }

  const completionPercentage = calculateCompletion(profile)

  return {
    profile: {
      startupName: profile.startupName,
      website: null,
      description: profile.description,
      industry: profile.industry,
      stage: profile.stage,
      businessModel: profile.businessModel,
      foundingYear: profile.foundedYear,
      headquarters: profile.location,
      targetMarket: null,
      targetCustomer: profile.targetCustomer,
      problemStatement: null,
      solution: null,
      uniqueValueProposition: null,
      revenueModel: profile.pricingModel,
      currentMonthlyRevenue: profile.monthlyRevenue,
      monthlyExpenses: profile.monthlyExpenses,
      monthlyGrowthRate: profile.growthRate,
      churnRate: profile.churnRate,
      userCount: profile.customerCount,
      teamSize: profile.teamSize,
      fundingRaised: profile.fundingRaised,
      currentFundingTarget: profile.currentFundingTarget,
      intendedUseOfFunds: null,
      competitors: profile.competitors,
      founderName: null,
      founderEmail: null,
      completionPercentage,
      onboardingComplete: profile.onboardingComplete,
    },
    exists: true,
  }
}

export async function createOrUpdateProfile(
  workspaceId: string,
  data: Record<string, unknown>,
): Promise<NormalizedProfile> {
  const existing = await prisma.startupProfile.findUnique({
    where: { workspaceId },
  })

  const updateData: Record<string, unknown> = {}
  const fieldMapping: Record<string, string> = {
    startupName: 'startupName',
    description: 'description',
    industry: 'industry',
    stage: 'stage',
    businessModel: 'businessModel',
    foundingYear: 'foundedYear',
    headquarters: 'location',
    targetCustomer: 'targetCustomer',
    revenueModel: 'pricingModel',
    currentMonthlyRevenue: 'monthlyRevenue',
    monthlyExpenses: 'monthlyExpenses',
    monthlyGrowthRate: 'growthRate',
    churnRate: 'churnRate',
    userCount: 'customerCount',
    teamSize: 'teamSize',
    fundingRaised: 'fundingRaised',
    currentFundingTarget: 'currentFundingTarget',
    competitors: 'competitors',
  }

  for (const [from, to] of Object.entries(fieldMapping)) {
    if (data[from] !== undefined) {
      updateData[to] = data[from]
    }
  }

  const profile = existing
    ? await prisma.startupProfile.update({
        where: { workspaceId },
        data: updateData as never,
      })
    : await prisma.startupProfile.create({
        data: {
          workspaceId,
          startupName: (data.startupName as string) || 'My Startup',
          ...updateData,
        } as never,
      })

  const completionPercentage = calculateCompletion(profile)

  if (profile.completionPercentage !== completionPercentage) {
    await prisma.startupProfile.update({
      where: { workspaceId },
      data: { completionPercentage },
    })
  }

  return {
    startupName: profile.startupName,
    website: null,
    description: profile.description,
    industry: profile.industry,
    stage: profile.stage,
    businessModel: profile.businessModel,
    foundingYear: profile.foundedYear,
    headquarters: profile.location,
    targetMarket: null,
    targetCustomer: profile.targetCustomer,
    problemStatement: null,
    solution: null,
    uniqueValueProposition: null,
    revenueModel: profile.pricingModel,
    currentMonthlyRevenue: profile.monthlyRevenue,
    monthlyExpenses: profile.monthlyExpenses,
    monthlyGrowthRate: profile.growthRate,
    churnRate: profile.churnRate,
    userCount: profile.customerCount,
    teamSize: profile.teamSize,
    fundingRaised: profile.fundingRaised,
    currentFundingTarget: profile.currentFundingTarget,
    intendedUseOfFunds: null,
    competitors: profile.competitors,
    founderName: null,
    founderEmail: null,
    completionPercentage,
    onboardingComplete: profile.onboardingComplete,
  }
}

export async function getCompletionPercentage(workspaceId: string): Promise<number> {
  const profile = await prisma.startupProfile.findUnique({
    where: { workspaceId },
    select: { completionPercentage: true },
  })
  return profile?.completionPercentage ?? 0
}
