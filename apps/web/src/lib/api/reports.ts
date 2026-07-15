import { get, post } from './client'
import type { Report } from '@startos/shared'

interface PaginatedResult<T> {
  data: T[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

export async function generateReport(title: string, pitchAnalysisId?: string): Promise<{ id: string }> {
  return post<{ id: string }>('/reports', { title, pitchAnalysisId })
}

export async function getReports(page = 1, limit = 20): Promise<PaginatedResult<Report>> {
  const response = await get<PaginatedResult<Report> & { success: boolean }>(
    `/reports?page=${page}&limit=${limit}`
  )
  return response as unknown as PaginatedResult<Report>
}

export async function getReport(reportId: string): Promise<Report> {
  return get<Report>(`/reports/${reportId}`)
}

export function getReportDownloadUrl(reportId: string): string {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000'
  return `${apiUrl}/api/reports/${reportId}/download`
}
