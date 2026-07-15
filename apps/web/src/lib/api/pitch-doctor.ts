import { get, post, del, uploadFile } from './client'
import type { PitchDeck, PitchAnalysis } from '@startos/shared'

interface UploadResult {
  deckId: string
  filename: string
  fileSize: number
  pageCount?: number
}

interface AnalysisHistoryItem {
  id: string
  deckName: string
  deckId: string
  overallScore: number | null
  version: number
  aiModel: string | null
  summary: string | null
  completedRecommendations: number
  createdAt: string
}

interface PaginatedResult<T> {
  data: T[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

export async function uploadPitchDeck(file: File): Promise<UploadResult> {
  return uploadFile<UploadResult>('/pitch-doctor/upload', file)
}

export async function analyzePitchDeck(deckId: string, provider?: string): Promise<{ status: string; deckId: string }> {
  return post<{ status: string; deckId: string }>(`/pitch-doctor/decks/${deckId}/analyze`, provider ? { provider } : {})
}

export async function getPitchDecks(): Promise<PitchDeck[]> {
  return get<PitchDeck[]>('/pitch-doctor/decks')
}

export async function getPitchDeck(deckId: string): Promise<PitchDeck> {
  return get<PitchDeck>(`/pitch-doctor/decks/${deckId}`)
}

export async function deletePitchDeck(deckId: string): Promise<void> {
  return del<void>(`/pitch-doctor/decks/${deckId}`)
}

export async function getPitchAnalysis(analysisId: string): Promise<PitchAnalysis> {
  return get<PitchAnalysis>(`/pitch-doctor/analyses/${analysisId}`)
}

export async function getAnalysisHistory(page = 1, limit = 20): Promise<PaginatedResult<AnalysisHistoryItem>> {
  const response = await get<PaginatedResult<AnalysisHistoryItem> & { success: boolean }>(
    `/pitch-doctor/history?page=${page}&limit=${limit}`
  )
  return response as unknown as PaginatedResult<AnalysisHistoryItem>
}

export async function retryAnalysis(deckId: string): Promise<{ status: string }> {
  return post<{ status: string }>(`/pitch-doctor/decks/${deckId}/retry`)
}
