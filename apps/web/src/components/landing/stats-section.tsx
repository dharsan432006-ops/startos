'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { TrendingUp, Building2, FileText, Headphones } from 'lucide-react'

const stats = [
  { value: 98, suffix: '%', label: 'Forecast Accuracy', icon: TrendingUp, gradient: 'from-blue-500 to-cyan-500' },
  { value: 50, suffix: 'K+', label: 'Startups Analyzed', icon: Building2, gradient: 'from-purple-500 to-pink-500' },
  { value: 5, suffix: 'M+', label: 'Pitches Reviewed', icon: FileText, gradient: 'from-orange-500 to-red-500' },
  { value: 24, suffix: '/7', label: 'AI Support', icon: Headphones, gradient: 'from-green-500 to-emerald-500' },
]

function Counter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    const duration = 2000
    const steps = 60
    const increment = target / steps
    let current = 0
    const timer = setInterval(() => {
      current += increment
      if (current >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(Math.floor(current))
      }
    }, duration / steps)
    return () => clearInterval(timer)
  }, [target])

  return (
    <span className="text-4xl font-bold tracking-tight sm:text-5xl">
      {count}
      {suffix}
    </span>
  )
}

export function StatsSection() {
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-6xl px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {stats.map((stat, i) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-strong group relative overflow-hidden rounded-2xl p-8 text-center"
              >
                <div className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${stat.gradient}`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <div className="bg-gradient-to-r from-primary to-purple-500 bg-clip-text text-transparent">
                  <Counter target={stat.value} suffix={stat.suffix} />
                </div>
                <div className="mt-2 text-sm text-muted-foreground">{stat.label}</div>
                <div className="absolute inset-0 bg-gradient-to-t from-primary/5 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
