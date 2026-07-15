const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000'

export class ApiError extends Error {
  status: number

  constructor(message: string, status: number) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

function getDevToken(): string | null {
  try {
    const { isAuthDisabled, MOCK_SESSION } = require('../dev-auth')
    if (isAuthDisabled) {
      return MOCK_SESSION.apiToken || null
    }
  } catch {
    return null
  }
  return null
}

async function getToken(): Promise<string | null> {
  const devToken = getDevToken()
  if (devToken) return devToken

  try {
    const { getSession } = await import('next-auth/react')
    const session = await getSession()
    if (session && 'apiToken' in session) {
      return (session as { apiToken?: string }).apiToken || null
    }
    return null
  } catch {
    return null
  }
}

async function request<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  const token = await getToken()

  const headers: Record<string, string> = {}

  if (token) {
    headers['Authorization'] = `Bearer ${token}`
  }

  const isFormData = options.body instanceof FormData
  if (!isFormData) {
    headers['Content-Type'] = 'application/json'
  }

  const response = await fetch(`${API_URL}/api${path}`, {
    ...options,
    headers: { ...headers, ...(options.headers as Record<string, string>) },
  })

  if (!response.ok) {
    const body = await response.json().catch(() => ({}))
    throw new ApiError(
      (body as Record<string, string>).error || `Request failed with status ${response.status}`,
      response.status,
    )
  }

  const body = await response.json()
  return (body as Record<string, unknown>).data as T
}

export async function get<T>(path: string): Promise<T> {
  return request<T>(path, { method: 'GET' })
}

export async function post<T>(path: string, body?: unknown): Promise<T> {
  return request<T>(path, {
    method: 'POST',
    body: body instanceof FormData ? body : JSON.stringify(body),
  })
}

export async function put<T>(path: string, body?: unknown): Promise<T> {
  return request<T>(path, {
    method: 'PUT',
    body: JSON.stringify(body),
  })
}

export async function del<T>(path: string): Promise<T> {
  return request<T>(path, { method: 'DELETE' })
}

export async function uploadFile<T>(path: string, file: File): Promise<T> {
  const formData = new FormData()
  formData.append('file', file)
  return request<T>(path, {
    method: 'POST',
    body: formData,
  })
}
