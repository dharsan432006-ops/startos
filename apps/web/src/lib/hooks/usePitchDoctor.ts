'use client'

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
  uploadPitchDeck,
  analyzePitchDeck,
  getPitchDecks,
  getPitchDeck,
  getPitchAnalysis,
  getAnalysisHistory,
  deletePitchDeck,
  retryAnalysis,
} from '../api/pitch-doctor'
import type { PitchDeck, PitchAnalysis } from '@startos/shared'

export function usePitchDecks() {
  return useQuery<PitchDeck[]>({
    queryKey: ['pitch-decks'],
    queryFn: getPitchDecks,
    staleTime: 15000,
  })
}

export function usePitchDeck(deckId: string | undefined) {
  return useQuery<PitchDeck>({
    queryKey: ['pitch-deck', deckId],
    queryFn: () => getPitchDeck(deckId!),
    enabled: !!deckId,
  })
}

export function usePitchAnalysis(analysisId: string | undefined) {
  return useQuery<PitchAnalysis>({
    queryKey: ['pitch-analysis', analysisId],
    queryFn: () => getPitchAnalysis(analysisId!),
    enabled: !!analysisId,
    refetchInterval: (query) => {
      const data = query.state.data
      return data ? false : 3000
    },
  })
}

export function useAnalysisHistory(page = 1, limit = 20) {
  return useQuery({
    queryKey: ['analysis-history', page, limit],
    queryFn: () => getAnalysisHistory(page, limit),
    staleTime: 15000,
  })
}

export function useUploadPitchDeck() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (file: File) => uploadPitchDeck(file),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['pitch-decks'] })
    },
  })
}

export function useAnalyzePitchDeck() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ deckId, provider }: { deckId: string; provider?: string }) =>
      analyzePitchDeck(deckId, provider),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['pitch-decks'] })
      queryClient.invalidateQueries({ queryKey: ['analysis-history'] })
    },
  })
}

export function useDeletePitchDeck() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (deckId: string) => deletePitchDeck(deckId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['pitch-decks'] })
      queryClient.invalidateQueries({ queryKey: ['analysis-history'] })
    },
  })
}

export function useRetryAnalysis() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (deckId: string) => retryAnalysis(deckId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['pitch-decks'] })
    },
  })
}
