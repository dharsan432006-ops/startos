import { ArrowRight, Sparkles, CheckCircle } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@startos/ui'

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/3 to-background" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/15 via-transparent to-transparent" />
      <div className="absolute inset-0 bg-dot-grid opacity-40" />

      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-primary/20 rounded-full blur-[128px] animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/15 rounded-full blur-[128px] animate-pulse delay-1000" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 text-center">
        <div className="mb-6 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm text-muted-foreground">
            <Sparkles className="h-4 w-4 text-primary" />
            <span>Introducing StartOS — AI-Powered Startup Operating System</span>
          </div>
        </div>

        <h1 className="animate-fade-in-up animate-delay-200 text-4xl font-bold tracking-tight sm:text-6xl md:text-7xl lg:text-8xl leading-[1.1]">
          <span className="text-foreground">Build. Predict.</span>
          <br />
          <span className="gradient-text">Dominate.</span>
        </h1>

        <p className="animate-fade-in-up animate-delay-400 mx-auto mt-6 max-w-2xl text-lg text-muted-foreground/70 sm:text-xl leading-relaxed">
          The all-in-one AI operating system for modern startups. From ideation to IPO — forecast, analyze, pitch, and scale with 26+ AI-powered tools.
        </p>

        <div className="animate-fade-in-up animate-delay-600 mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <Link href="/register">
            <Button variant="gradient" size="xl" className="rounded-full" rightIcon={<ArrowRight className="h-5 w-5" />}>
              Get Started Free
            </Button>
          </Link>
          <Link href="/dashboard/demo">
            <Button variant="glass" size="xl" className="rounded-full">
              Watch Demo
            </Button>
          </Link>
        </div>

        <div className="animate-fade-in animate-delay-1000 mt-16 flex flex-wrap items-center justify-center gap-8 text-sm text-muted-foreground/60">
          <span className="flex items-center gap-1.5"><CheckCircle className="h-4 w-4 text-success" /> No credit card required</span>
          <span className="flex items-center gap-1.5"><CheckCircle className="h-4 w-4 text-success" /> Free tier included</span>
          <span className="flex items-center gap-1.5"><CheckCircle className="h-4 w-4 text-success" /> AI-powered from day one</span>
        </div>
      </div>
    </section>
  )
}
