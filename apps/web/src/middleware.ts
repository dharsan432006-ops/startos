import { jwtDecrypt } from 'jose'
import { isAuthDisabled, MOCK_USER } from '@/lib/dev-auth'

const AUTH_SECRET = new TextEncoder().encode(process.env.AUTH_SECRET || '')
const SESSION_COOKIE = process.env.NODE_ENV === 'production'
  ? '__Secure-next-auth.session-token'
  : 'next-auth.session-token'

async function isAuthenticated(req: Request): Promise<boolean> {
  try {
    const cookie = req.headers.get('cookie') || ''
    const tokenCookie = cookie.split(';').find(c => c.trim().startsWith(`${SESSION_COOKIE}=`))
    if (!tokenCookie) return false
    const token = tokenCookie.split('=')[1]
    if (!token) return false
    await jwtDecrypt(token, AUTH_SECRET, { clockTolerance: 15 })
    return true
  } catch {
    return false
  }
}

const handler = isAuthDisabled
  ? (req: any) => {
      req.auth = { user: MOCK_USER }
      const isOnAuth = req.nextUrl.pathname.startsWith('/login') || req.nextUrl.pathname.startsWith('/register')
      if (isOnAuth) return Response.redirect(new URL('/dashboard', req.url))
    }
  : async (req: any) => {
      const isLoggedIn = await isAuthenticated(req)
      const isOnDashboard = req.nextUrl.pathname.startsWith('/dashboard')
      const isOnAuth = req.nextUrl.pathname.startsWith('/login') || req.nextUrl.pathname.startsWith('/register')

      if (isOnDashboard && !isLoggedIn) {
        return Response.redirect(new URL('/login', req.url))
      }

      if (isOnAuth && isLoggedIn) {
        return Response.redirect(new URL('/dashboard', req.url))
      }
    }

export default handler

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico|landing).*)'],
}
