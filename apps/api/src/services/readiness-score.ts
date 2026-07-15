import { prisma } from '@startos/database'
import type { StartupProfile, PitchAnalysis, HealthScoreCategory } from '@prisma/client'

interface WeightedCategory {
  name: string
  weight: number
  source: 'pitch-analysis' | 'startup-profile'
  field: string
}

const CATEGORIES: WeightedCategory[] = [
  { name: 'Pitch Quality', weight: 0.25, source: 'pitch-analysis', field: 'overallScore' },
  { name: 'Market Clarity', weight: 0.15, source: 'startup-profile', field: 'industry' },
  { name: 'Problem-Solution Fit', weight: 0.10, source: 'pitch-analysis', field: 'problemClarityScore' },
  { name: 'Traction', weight: 0.12, source: 'startup-profile', field: 'customerCount' },
  { name: 'Financial Health', weight: 0.10, source: 'startup-profile', field: 'monthlyRevenue' },
  { name: 'Team Strength', weight: 0.08, source: 'startup-profile', field: 'teamSize' },
  { name: 'Competitive Differentiation', weight: 0.08, source: 'pitch-analysis', field: 'competitionScore' },
  { name: 'Investor Fit', weight: 0.05, source: 'startup-profile', field: 'fundingRaised' },
  { name: 'Data-Room Completeness', weight: 0.05, source: 'startup-profile', field: 'completionPercentage' },
  { name: 'Fundraising Preparedness', weight: 0.02, source: 'startup-profile', field: 'onboardingComplete' },
]

interface CategoryScore {
  name: string
  score: number
  maxScore: number
  reason: string
  missingData: string | null
}

export interface ReadinessResult {
  overallScore: number
  categories: CategoryScore[]
  confidenceLevel: 'HIGH' | 'MEDIUM' | 'LOW'
  missingDataPenalty: number
  strengths: string[]
  criticalGaps: string[]
  topRisk: string
  recommendedAction: string
}

export async function calculateReadinessScore(
  workspaceId: string,
  analysis?: Pick<PitchAnalysis, 'overallScore' | 'problemClarityScore' | 'solutionStrengthScore' | 'marketOpportunityScore' | 'tractionScore' | 'businessModelScore' | 'competitionScore' | 'goToMarketScore' | 'financialCredibilityScore' | 'teamScore' | 'storytellingScore' | 'confidenceScore'> | null,
): Promise<ReadinessResult> {
  const profile = await prisma.startupProfile.findUnique({
    where: { workspaceId },
  })

  const categories: CategoryScore[] = []
  let totalWeightedScore = 0
  let totalWeight = 0
  let missingFields = 0
  const totalFields = CATEGORIES.length

  for (const cat of CATEGORIES) {
    let score = 0
    let reason = ''
    let missingData: string | null = null

    if (cat.source === 'pitch-analysis' && analysis) {
      const analysisScore = analysis[cat.field as keyof typeof analysis] as number | null
      if (analysisScore !== null && analysisScore !== undefined) {
        score = analysisScore
        reason = `Based on pitch deck analysis`
      } else {
        missingData = 'No pitch analysis data available for this category'
        missingFields++
      }
    } else if (cat.source === 'startup-profile' && profile) {
      const profileVal = profile[cat.field as keyof StartupProfile]
      if (profileVal !== null && profileVal !== undefined && profileVal !== '') {
        switch (cat.field) {
          case 'customerCount':
            score = Math.min(100, ((profileVal as number) / 1000) * 100)
            break
          case 'monthlyRevenue':
            score = Math.min(100, ((profileVal as number) / 100000) * 100)
            break
          case 'teamSize':
            score = Math.min(100, ((profileVal as number) / 20) * 100)
            break
          case 'fundingRaised':
            score = profileVal as number > 0 ? 70 : 30
            break
          case 'completionPercentage':
            score = profileVal as number
            break
          case 'onboardingComplete':
            score = profileVal as boolean ? 100 : 30
            break
          default:
            score = profileVal ? 70 : 30
        }
        reason = `Based on startup profile data`
      } else {
        missingData = 'Missing startup profile information'
        missingFields++
      }
    } else {
      missingData = 'No data available for this category'
      missingFields++
    }

    if (missingData) {
      score = 0
    }

    categories.push({
      name: cat.name,
      score: Math.round(score),
      maxScore: 100,
      reason,
      missingData,
    })

    if (!missingData) {
      totalWeightedScore += score * cat.weight
      totalWeight += cat.weight
    }
  }

  const missingDataPenalty = Math.round((missingFields / totalFields) * 30)
  const baseScore = totalWeight > 0 ? totalWeightedScore / totalWeight : 0
  const overallScore = Math.max(0, Math.min(100, Math.round(baseScore * (1 - missingDataPenalty / 100))))

  const dataRatio = (totalFields - missingFields) / totalFields
  const confidenceLevel: 'HIGH' | 'MEDIUM' | 'LOW' =
    dataRatio >= 0.8 ? 'HIGH' : dataRatio >= 0.5 ? 'MEDIUM' : 'LOW'

  const sortedCategories = [...categories].sort((a, b) => a.score - b.score)
  const strengths = sortedCategories
    .filter((c) => c.score >= 60 && !c.missingData)
    .slice(0, 3)
    .map((c) => c.name)
  const criticalGaps = sortedCategories
    .filter((c) => c.score < 50 || c.missingData)
    .slice(0, 3)
    .map((c) => c.name)

  const weakestCat = sortedCategories[0]
  const topRisk = weakestCat
    ? `Weakest area: ${weakestCat.name} (${weakestCat.score}/100)`
    : 'Incomplete data - complete your profile for accurate assessment'

  const recommendedAction = criticalGaps.length > 0
    ? `Focus on improving: ${criticalGaps.join(', ')}`
    : 'Your fundraising readiness looks solid. Focus on refining your pitch and reaching out to investors.'

  const scoreHistory = {
    scores: [{ date: new Date().toISOString(), score: overallScore }],
  }

  await prisma.healthScore.create({
    data: {
      workspaceId,
      overallScore,
      changeFromLast: 0,
      strongestCategory: strengths[0] || null,
      weakestCategory: criticalGaps[0] || null,
      topRisk,
      recommendedAction,
      scoreHistory,
      categories: {
        create: categories.map((c) => ({
          name: c.name,
          score: c.score,
          maxScore: c.maxScore,
          reason: c.reason,
          missingData: c.missingData,
        })),
      },
    },
  })

  return {
    overallScore,
    categories,
    confidenceLevel,
    missingDataPenalty,
    strengths,
    criticalGaps,
    topRisk,
    recommendedAction,
  }
}

export async function getScoreHistory(workspaceId: string) {
  const scores = await prisma.healthScore.findMany({
    where: { workspaceId },
    orderBy: { createdAt: 'desc' },
    take: 20,
    select: {
      id: true,
      overallScore: true,
      changeFromLast: true,
      createdAt: true,
      categories: {
        select: { name: true, score: true, maxScore: true, missingData: true },
      },
    },
  })

  return scores.map((s) => ({
    id: s.id,
    overallScore: s.overallScore,
    changeFromLast: s.changeFromLast,
    createdAt: s.createdAt.toISOString(),
    categories: s.categories,
  }))
}
