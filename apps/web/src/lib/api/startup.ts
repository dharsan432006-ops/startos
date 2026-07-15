import { get, post, put } from './client'
import type { StartupProfile } from '@startos/shared'

export async function getStartupProfile(): Promise<StartupProfile | null> {
  return get<StartupProfile | null>('/startup')
}

export async function createStartupProfile(data: Record<string, unknown>): Promise<StartupProfile> {
  return post<StartupProfile>('/startup', data)
}

export async function updateStartupProfile(data: Record<string, unknown>): Promise<StartupProfile> {
  return put<StartupProfile>('/startup', data)
}

export async function getProfileCompletion(): Promise<number> {
  const result = await get<{ completionPercentage: number }>('/startup/completion')
  return result.completionPercentage
}
