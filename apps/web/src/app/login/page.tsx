'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Sparkles, Mail, Github } from 'lucide-react'
import Link from 'next/link'
import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { Button, Input } from '@startos/ui'

export default function LoginPage() {
  const router = useRouter()

  useEffect(() => {
    if (process.env.NEXT_PUBLIC_DISABLE_AUTH === 'true') router.replace('/dashboard')
  }, [router])

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      const result = await signIn('credentials', { email, password, redirect: false })
      if (result?.ok) router.push('/dashboard')
    } finally { setLoading(false) }
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden p-4">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/20 via-transparent to-transparent" />
      <div className="absolute inset-0 bg-dot-grid opacity-30" />

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="relative z-10 w-full max-w-md">
        <div className="rounded-2xl border border-border/40 bg-card card-shadow-lg p-6 lg:p-8">
          <div className="mb-8 text-center">
            <Link href="/landing" className="mb-6 inline-flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-purple-600 shadow-lg shadow-primary/25">
                <Sparkles className="h-4 w-4 text-white" />
              </div>
              <span className="text-lg font-bold text-foreground">StartOS</span>
            </Link>
            <h1 className="mt-5 text-2xl font-semibold tracking-tight">Welcome back</h1>
            <p className="mt-1.5 text-sm text-muted-foreground/60">Sign in to your account to continue</p>
          </div>

          <div className="space-y-3">
            <Button onClick={() => signIn('google', { callbackUrl: '/dashboard' })} variant="outline" size="lg" className="w-full" leftIcon={
              <svg className="h-5 w-5" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
              </svg>
            }>Continue with Google</Button>
            <Button onClick={() => signIn('github', { callbackUrl: '/dashboard' })} variant="outline" size="lg" className="w-full" leftIcon={<Github className="h-5 w-5" />}>Continue with GitHub</Button>
          </div>

          <div className="my-6 flex items-center gap-4">
            <div className="flex-1 border-t border-border/40" />
            <span className="text-xs text-muted-foreground/40">OR</span>
            <div className="flex-1 border-t border-border/40" />
          </div>

          <form onSubmit={handleEmailLogin} className="space-y-4">
            <Input label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" required icon={<Mail className="h-4 w-4" />} />
            <Input label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter your password" required />
            <Button type="submit" loading={loading} className="w-full" size="lg">{loading ? 'Signing in...' : 'Sign in with Email'}</Button>
          </form>

          <p className="mt-6 text-center text-sm text-muted-foreground/60">
            Don&apos;t have an account?{' '}
            <Link href="/register" className="font-medium text-primary hover:text-primary/80 transition-colors">Sign up</Link>
          </p>
        </div>
      </motion.div>
    </div>
  )
}
