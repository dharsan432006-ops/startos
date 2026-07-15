'use client'

import { motion } from 'framer-motion'

const logos = [
  'Y Combinator',
  'Sequoia Capital',
  'a16z',
  'Techstars',
  '500 Startups',
  'Accel',
  'Benchmark',
  'Greylock',
  'Kleiner Perkins',
  'Founders Fund',
  'Index Ventures',
  'Insight Partners',
]

export function MarqueeSection() {
  return (
    <section className="relative py-20">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-10 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-border/50 bg-card/50 px-4 py-1.5 text-xs text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            Trusted by startups backed by the world&apos;s top investors
          </div>
        </div>
        <div className="relative overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-background to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-background to-transparent" />
          <motion.div
            className="flex gap-20"
            animate={{ x: ['0%', '-50%'] }}
            transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
          >
            {[...logos, ...logos].map((logo, i) => (
              <div
                key={i}
                className="flex h-14 items-center whitespace-nowrap rounded-xl border border-border/30 bg-card/30 px-6 text-base font-semibold text-muted-foreground/40 backdrop-blur-sm transition-colors hover:text-muted-foreground/70"
              >
                {logo}
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
