import { X, Check } from 'lucide-react'

const problems = [
  'Juggling 20+ disconnected tools',
  'Manual market research',
  'Guesswork in forecasting',
  'Weak pitch decks',
  'Finding the right investors',
]

const solutions = [
  'One unified AI platform',
  'Automated AI analysis',
  'Data-driven predictions',
  'AI-powered pitch optimization',
  'Smart investor matching',
]

export function ProblemSolutionSection() {
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-6xl px-4">
        <div className="animate-fade-in-up mb-16 text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            The old way vs{' '}
            <span className="bg-gradient-to-r from-primary to-purple-500 bg-clip-text text-transparent">
              the StartOS way
            </span>
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {/* Problems */}
          <div className="animate-slide-in-left space-y-4 rounded-2xl border border-destructive/20 bg-destructive/5 p-8">
            <h3 className="mb-6 flex items-center gap-2 text-xl font-semibold text-destructive">
              <X className="h-5 w-5" />
              Traditional Approach
            </h3>
            {problems.map((problem) => (
              <div
                key={problem}
                className="flex items-center gap-3 rounded-lg bg-destructive/10 px-4 py-3 text-sm"
              >
                <X className="h-4 w-4 shrink-0 text-destructive" />
                {problem}
              </div>
            ))}
          </div>

          {/* Solutions */}
          <div className="animate-slide-in-right space-y-4 rounded-2xl border border-primary/20 bg-primary/5 p-8">
            <h3 className="mb-6 flex items-center gap-2 text-xl font-semibold text-primary">
              <Check className="h-5 w-5" />
              StartOS Platform
            </h3>
            {solutions.map((solution) => (
              <div
                key={solution}
                className="flex items-center gap-3 rounded-lg bg-primary/10 px-4 py-3 text-sm"
              >
                <Check className="h-4 w-4 shrink-0 text-primary" />
                {solution}
              </div>
            ))}
          </div>
          </div>
        </div>
    </section>
  )
}
