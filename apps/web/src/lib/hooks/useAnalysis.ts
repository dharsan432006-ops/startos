'use client'

import { useQuery, useMutation } from '@tanstack/react-query'
import { calculateReadiness, getReadinessHistory } from '../api/analysis'

export function useReadinessScore(pitchAnalysisId?: string) {
  return useMutation({
    mutationFn: () => calculateReadiness(pitchAnalysisId ? { pitchAnalysisId } : undefined),
  })
}

export function useReadinessHistory() {
  return useQuery({
    queryKey: ['readiness-history'],
    queryFn: getReadinessHistory,
    staleTime: 30000,
  })
}
