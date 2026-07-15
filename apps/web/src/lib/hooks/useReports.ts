'use client'

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { generateReport, getReports, getReport } from '../api/reports'

export function useReports(page = 1, limit = 20) {
  return useQuery({
    queryKey: ['reports', page, limit],
    queryFn: () => getReports(page, limit),
    staleTime: 15000,
  })
}

export function useReport(reportId: string | undefined) {
  return useQuery({
    queryKey: ['report', reportId],
    queryFn: () => getReport(reportId!),
    enabled: !!reportId,
  })
}

export function useGenerateReport() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ title, pitchAnalysisId }: { title: string; pitchAnalysisId?: string }) =>
      generateReport(title, pitchAnalysisId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['reports'] })
    },
  })
}
