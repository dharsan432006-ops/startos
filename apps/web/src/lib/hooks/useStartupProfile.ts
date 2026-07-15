'use client'

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getStartupProfile, createStartupProfile, updateStartupProfile, getProfileCompletion } from '../api/startup'
import type { StartupProfile } from '@startos/shared'

export function useStartupProfile() {
  return useQuery<StartupProfile | null>({
    queryKey: ['startup-profile'],
    queryFn: getStartupProfile,
    staleTime: 30000,
  })
}

export function useProfileCompletion() {
  return useQuery<number>({
    queryKey: ['startup-profile', 'completion'],
    queryFn: getProfileCompletion,
    staleTime: 30000,
  })
}

export function useCreateStartupProfile() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: Record<string, unknown>) => createStartupProfile(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['startup-profile'] })
    },
  })
}

export function useUpdateStartupProfile() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: Record<string, unknown>) => updateStartupProfile(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['startup-profile'] })
      queryClient.invalidateQueries({ queryKey: ['startup-profile', 'completion'] })
    },
  })
}
