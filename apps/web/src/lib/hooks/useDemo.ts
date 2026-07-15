'use client'

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getDemoWorkspace, resetDemoData, getDemoStatus } from '../api/demo'

export function useDemoWorkspace() {
  return useQuery({
    queryKey: ['demo-workspace'],
    queryFn: getDemoWorkspace,
    retry: false,
  })
}

export function useDemoStatus() {
  return useQuery({
    queryKey: ['demo-status'],
    queryFn: getDemoStatus,
    staleTime: 30000,
  })
}

export function useResetDemo() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: resetDemoData,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['demo-workspace'] })
      queryClient.invalidateQueries({ queryKey: ['demo-status'] })
    },
  })
}
