export const isAuthDisabled =
  process.env.NEXT_PUBLIC_DISABLE_AUTH === 'true' &&
  process.env.NODE_ENV !== 'production'

export const MOCK_USER = {
  id: 'dev-mock-user-id',
  name: 'Alex Turner',
  email: 'alex@startos.local',
  image: null,
  role: 'OWNER' as const,
  plan: 'Free Plan',
}

export const MOCK_SESSION = {
  user: {
    id: MOCK_USER.id,
    name: MOCK_USER.name,
    email: MOCK_USER.email,
    image: MOCK_USER.image,
    role: MOCK_USER.role,
  },
  apiToken: 'dev-mock-token',
  expires: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString(),
}
