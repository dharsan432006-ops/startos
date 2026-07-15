import { get, post } from './client'
import type { ReadinessScore } from '@startos/shared'

interface ReadinessInput {
  pitchAnalysisId?: string
}

interface ReadinessResult {
  overallScore: number
  categories: {
    name: string
    score: number
    maxScore: number
    reason: string
    missingData: string | null
  }[]
  confidenceLevel: 'HIGH' | 'MEDIUM' | 'LOW'
  missingDataPenalty: number
  strengths: string[]
  criticalGaps: string[]
  topRisk: string
  recommendedAction: string
}

interface ScoreHistoryItem {
  id: string
  overallScore: number
  changeFromLast: number | null
  createdAt: string
  categories: { name: string; score: number; maxScore: number; missingData: string | null }[]
}

export async function calculateReadiness(input?: ReadinessInput): Promise<ReadinessResult> {
  return post<ReadinessResult>('/analyze/readiness/calculate', input || {})
}

export async function getReadinessHistory(): Promise<ScoreHistoryItem[]> {
  return get<ScoreHistoryItem[]>('/analyze/readiness/history')
}
