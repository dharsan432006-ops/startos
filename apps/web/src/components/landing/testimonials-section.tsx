import { Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'CEO, NovaTech',
    initials: 'SC',
    content:
      'StartOS transformed how we approach our market strategy. ForecastIQ predicted our Q3 growth within 2% accuracy.',
    rating: 5,
  },
  {
    name: 'Marcus Rivera',
    role: 'Founder, CloudScale',
    initials: 'MR',
    content:
      'PitchDoctor helped us refine our deck so well that we closed our Series A in just 3 weeks. Absolutely game-changing.',
    rating: 5,
  },
  {
    name: 'Emily Watson',
    role: 'CTO, DataFlow',
    initials: 'EW',
    content:
      'The all-in-one platform replaced 15 different tools. Our productivity went up 3x and costs went down 60%.',
    rating: 5,
  },
  {
    name: 'David Park',
    role: 'Founder, GreenEnergy AI',
    initials: 'DP',
    content:
      'Investor Finder matched us with VCs who perfectly aligned with our vision. We found our lead investor in days, not months.',
    rating: 5,
  },
  {
    name: 'Aisha Patel',
    role: 'COO, FinLeap',
    initials: 'AP',
    content:
      'The AI Business Advisor caught a critical cash flow risk we missed. It saved us from a major mistake in our expansion planning.',
    rating: 5,
  },
  {
    name: 'James Okonkwo',
    role: 'Founder, Helios Robotics',
    initials: 'JO',
    content:
      'CompIntel gives us real-time competitor analysis that used to cost us thousands in consulting fees. Indispensable tool.',
    rating: 5,
  },
]

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: rating }).map((_, i) => (
        <svg
          key={i}
          className="h-3.5 w-3.5 text-amber-400"
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  )
}

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="relative overflow-hidden py-24">
      {/* Background gradient */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background via-primary/[0.02] to-background" />
      <div className="pointer-events-none absolute left-1/3 top-1/4 h-72 w-72 rounded-full bg-primary/[0.03] blur-3xl" />
      <div className="pointer-events-none absolute right-1/4 bottom-1/3 h-64 w-64 rounded-full bg-purple-500/[0.03] blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-4">
        <div className="animate-fade-in-up mb-16 text-center">
          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
            Loved by{' '}
            <span className="gradient-text-warm">
              founders worldwide
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            See why thousands of startups trust StartOS to power their growth.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
          {testimonials.map((testimonial, i) => {
            const gradients = [
              'from-blue-500 to-cyan-500',
              'from-purple-500 to-pink-500',
              'from-orange-500 to-red-500',
              'from-green-500 to-emerald-500',
              'from-violet-500 to-indigo-500',
              'from-amber-500 to-yellow-500',
            ]

            return (
              <div key={testimonial.name} className="animate-fade-in-up group relative overflow-hidden rounded-2xl" style={{ animationDelay: `${i * 0.1}s` }}>
                {/* Glass background */}
                <div className="absolute inset-0 glass-strong" />

                {/* Hover glow */}
                <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  <div className="absolute -inset-4 bg-gradient-to-br from-primary/[0.03] via-transparent to-purple-500/[0.03] blur-3xl" />
                </div>

                <div className="relative p-7 lg:p-8">
                  {/* Quote icon */}
                  <Quote className="mb-4 h-8 w-8 text-primary/20" />

                  {/* Star rating + company logo placeholder */}
                  <div className="mb-4 flex items-center justify-between">
                    <StarRating rating={testimonial.rating} />
                    <div className="flex h-7 items-center gap-1.5 rounded-md border border-border/40 bg-card/40 px-2.5 text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
                      <div className="h-3.5 w-3.5 rounded bg-gradient-to-br from-primary/40 to-purple-500/40" />
                      Co.
                    </div>
                  </div>

                  {/* Quote */}
                  <p className="mb-6 text-sm leading-relaxed italic text-muted-foreground">
                    &ldquo;{testimonial.content}&rdquo;
                  </p>

                  {/* Avatar + Name */}
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br text-xs font-bold text-white shadow-lg ${gradients[i % gradients.length]}`}
                    >
                      {testimonial.initials}
                    </div>
                    <div>
                      <p className="text-sm font-medium leading-tight">{testimonial.name}</p>
                      <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
