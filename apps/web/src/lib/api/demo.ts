import { get, post } from './client'

interface DemoWorkspace {
  workspaceId: string
  name: string
  description: string
  isDemo: boolean
}

interface DemoStatus {
  initialized: boolean
}

export async function getDemoWorkspace(): Promise<DemoWorkspace> {
  return get<DemoWorkspace>('/demo/workspace')
}

export async function resetDemoData(): Promise<{ workspaceId: string; message: string }> {
  return post<{ workspaceId: string; message: string }>('/demo/reset')
}

export async function getDemoStatus(): Promise<DemoStatus> {
  return get<DemoStatus>('/demo/status')
}
