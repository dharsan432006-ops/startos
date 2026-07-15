'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Sparkles, Mail, User, Lock } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Button, Input } from '@startos/ui'

export default function RegisterPage() {
  const router = useRouter()

  useEffect(() => {
    if (process.env.NEXT_PUBLIC_DISABLE_AUTH === 'true') router.replace('/dashboard')
  }, [router])

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => { setLoading(false); router.push('/dashboard') }, 1000)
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
            <h1 className="mt-5 text-2xl font-semibold tracking-tight">Create your account</h1>
            <p className="mt-1.5 text-sm text-muted-foreground/60">Start your free trial — no credit card needed</p>
          </div>

          <form onSubmit={handleRegister} className="space-y-4">
            <Input label="Full Name" type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Alex Turner" required icon={<User className="h-4 w-4" />} />
            <Input label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" required icon={<Mail className="h-4 w-4" />} />
            <Input label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Create a strong password" required hint="Must be at least 8 characters" rightIcon={<Lock className="h-4 w-4" />} />
            <Button type="submit" loading={loading} className="w-full" size="lg">{loading ? 'Creating account...' : 'Create account'}</Button>
          </form>

          <p className="mt-6 text-center text-sm text-muted-foreground/60">
            Already have an account?{' '}
            <Link href="/login" className="font-medium text-primary hover:text-primary/80 transition-colors">Sign in</Link>
          </p>
        </div>
      </motion.div>
    </div>
  )
}
