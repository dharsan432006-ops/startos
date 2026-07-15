import {
  TrendingUp,
  Search,
  FileText,
  Users,
  BarChart3,
  Lightbulb,
  Sparkles,
  type LucideIcon,
} from 'lucide-react'

const features: {
  icon: LucideIcon
  title: string
  description: string
  gradient: string
}[] = [
  {
    icon: TrendingUp,
    title: 'ForecastIQ',
    description: 'Predict startup growth with AI-powered revenue forecasting, burn rate analysis, and market trend projection.',
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Search,
    title: 'CompIntel',
    description: 'Real-time competitive intelligence. Track competitors, compare features, and analyze market sentiment.',
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    icon: FileText,
    title: 'PitchDoctor',
    description: 'AI-powered pitch deck analysis. Score your slides, improve storytelling, and detect weak points.',
    gradient: 'from-orange-500 to-red-500',
  },
  {
    icon: Users,
    title: 'Investor Finder',
    description: 'Find the perfect investors. Match your startup with the right VC funds and angel investors.',
    gradient: 'from-green-500 to-emerald-500',
  },
  {
    icon: BarChart3,
    title: 'Market Analyzer',
    description: 'Deep market analysis with TAM/SAM/SOM, SWOT, PESTLE, and Porter\'s Five Forces.',
    gradient: 'from-violet-500 to-indigo-500',
  },
  {
    icon: Lightbulb,
    title: 'AI Business Advisor',
    description: 'Your 24/7 AI co-founder. Get strategic advice, risk alerts, and actionable growth plans.',
    gradient: 'from-amber-500 to-yellow-500',
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="relative overflow-hidden py-24">
      {/* Background layers */}
      <div className="pointer-events-none absolute inset-0 bg-dot-grid opacity-50" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />

      <div className="relative mx-auto max-w-6xl px-4">
        <div className="animate-fade-in-up mb-16 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-medium text-primary">
            <Sparkles className="h-3 w-3" />
            AI-Powered Platform
          </div>
          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
            Everything you need to{' '}
            <span className="gradient-text">
              scale your startup
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            26+ AI-powered modules that work together seamlessly. From market analysis to investor
            pitching — we&apos;ve got you covered.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div key={feature.title} className="animate-fade-in-up gradient-border group relative overflow-hidden rounded-2xl">
              <div className="relative h-full p-8">
                {/* Glass background */}
                <div className="absolute inset-0 glass-strong" />

                {/* Hover glow */}
                <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  <div className="absolute -inset-4 bg-gradient-to-br from-primary/5 via-transparent to-purple-500/5 blur-3xl" />
                </div>

                {/* AI badge */}
                <div className="relative mb-5 flex items-center justify-between">
                  <div
                    className={`inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br shadow-lg ${feature.gradient}`}
                  >
                    <feature.icon className="h-6 w-6 text-white" />
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full border border-primary/10 bg-primary/5 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-primary">
                    <span className="inline-block h-1.5 w-1.5 rounded-full bg-primary" />
                    AI
                  </span>
                </div>

                {/* Content */}
                <div className="relative">
                  <h3 className="mb-2 text-lg font-semibold tracking-tight">{feature.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {feature.description}
                  </p>
                </div>

                {/* Bottom gradient line accent */}
                <div className="relative mt-6 h-px w-full bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
