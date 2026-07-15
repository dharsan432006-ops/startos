import NextAuth from 'next-auth'
import Google from 'next-auth/providers/google'
import GitHub from 'next-auth/providers/github'
import Credentials from 'next-auth/providers/credentials'
import { isAuthDisabled, MOCK_SESSION } from './dev-auth'

const API_URL = process.env.API_URL || 'http://localhost:4000'

function createAuth() {
  if (isAuthDisabled) {
    const mockAuth = async () => MOCK_SESSION
    const mockSignIn = async () => ({ ok: true, error: null })
    const mockSignOut = async () => {}
    return { handlers: { GET: () => new Response(), POST: () => new Response() }, signIn: mockSignIn as any, signOut: mockSignOut as any, auth: mockAuth as any }
  }

  return NextAuth({
    providers: [
      Google,
      GitHub,
      Credentials({
        name: 'credentials',
        credentials: {
          email: { label: 'Email', type: 'email' },
          password: { label: 'Password', type: 'password' },
        },
        async authorize(credentials) {
          if (!credentials?.email || !credentials?.password) return null
          try {
            const res = await fetch(`${API_URL}/api/auth/login`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                email: credentials.email,
                password: credentials.password,
              }),
            })
            const json = await res.json()
            if (!json.success) return null
            const { user, token } = json.data
            return { id: user.id, email: user.email, name: user.name, apiToken: token } as any
          } catch {
            return null
          }
        },
      }),
    ],
    pages: {
      signIn: '/login',
      error: '/login',
    },
    session: {
      strategy: 'jwt',
    },
    callbacks: {
      async jwt({ token, user }) {
        if (user) {
          token.sub = user.id
          token.apiToken = (user as any).apiToken
        }
        return token
      },
      async session({ session, token }) {
        if (token.sub && session.user) {
          session.user.id = token.sub
          ;(session as any).apiToken = token.apiToken
        }
        return session
      },
    },
  })
}

export const { handlers, signIn, signOut, auth } = createAuth()
