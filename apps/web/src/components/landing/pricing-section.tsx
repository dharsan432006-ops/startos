'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { Check, ArrowRight, ShieldCheck } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'

const plans = [
  {
    name: 'Starter',
    price: { monthly: 29, yearly: 290 },
    description: 'Perfect for early-stage startups',
    features: [
      'Up to 3 team members',
      '5 AI modules',
      'Basic analytics',
      'Community support',
      '1GB storage',
    ],
    cta: 'Get Started',
    popular: false,
  },
  {
    name: 'Pro',
    price: { monthly: 99, yearly: 990 },
    description: 'For growing startups',
    features: [
      'Up to 15 team members',
      'All 26 AI modules',
      'Advanced analytics',
      'Priority support',
      '50GB storage',
      'Custom integrations',
      'API access',
    ],
    cta: 'Start Free Trial',
    popular: true,
  },
  {
    name: 'Enterprise',
    price: { monthly: 299, yearly: 2990 },
    description: 'For scale-ups and enterprises',
    features: [
      'Unlimited team members',
      'All AI modules + custom',
      'Enterprise analytics',
      'Dedicated support',
      'Unlimited storage',
      'Custom integrations',
      'API + GraphQL access',
      'SSO & audit logs',
      'SLA guarantee',
    ],
    cta: 'Contact Sales',
    popular: false,
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] } },
}

export function PricingSection() {
  const [annual, setAnnual] = useState(true)

  return (
    <section id="pricing" className="relative overflow-hidden py-24">
      {/* Background gradient orbs */}
      <div className="pointer-events-none absolute -left-48 -top-48 h-96 w-96 rounded-full bg-primary/5 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-48 -right-48 h-96 w-96 rounded-full bg-purple-500/5 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
          className="mb-16 text-center"
        >
          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
            Simple, transparent{' '}
            <span className="gradient-text">
              pricing
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            No hidden fees. No surprises. Start free and upgrade when you grow.
          </p>

          {/* Toggle with sliding indicator */}
          <div className="mt-8 flex items-center justify-center">
            <div className="relative inline-flex rounded-full border border-border/50 bg-card p-1">
              <div
                className="absolute inset-y-1 my-auto h-[calc(100%-8px)] w-[calc(50%-2px)] rounded-full bg-primary transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]"
                style={{ left: annual ? 'calc(50% + 1px)' : '1px' }}
              />
              <button
                onClick={() => setAnnual(false)}
                className={`relative z-10 rounded-full px-5 py-2 text-sm font-medium transition-colors duration-200 ${
                  !annual ? 'text-primary-foreground' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setAnnual(true)}
                className={`relative z-10 rounded-full px-5 py-2 text-sm font-medium transition-colors duration-200 ${
                  annual ? 'text-primary-foreground' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                Annual
                <span className="ml-1.5 rounded-full bg-green-500/15 px-1.5 py-0.5 text-[10px] font-semibold text-green-500">
                  Save 20%
                </span>
              </button>
            </div>
          </div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid gap-8 lg:grid-cols-3"
        >
          {plans.map((plan) => (
            <motion.div
              key={plan.name}
              variants={cardVariants}
              className={`card-hover relative rounded-2xl border ${
                plan.popular
                  ? 'border-primary/40 bg-gradient-to-b from-primary/[0.04] to-transparent shadow-lg shadow-primary/5'
                  : 'border-border/40 bg-card/30'
              }`}
            >
              {/* Popular badge - floating pill */}
              {plan.popular && (
                <div className="absolute -top-3.5 left-1/2 z-10 -translate-x-1/2">
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-1 text-xs font-semibold text-primary-foreground shadow-lg shadow-primary/25">
                    <span className="inline-block h-1.5 w-1.5 rounded-full bg-white/80" />
                    Most Popular
                  </div>
                </div>
              )}

              <div className="p-8">
                <h3 className="text-xl font-semibold tracking-tight">{plan.name}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">{plan.description}</p>

                <div className="mt-6">
                  <div className="flex items-baseline gap-1">
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={annual ? 'annual' : 'monthly'}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                        className="text-5xl font-bold tracking-tight"
                      >
                        ${annual ? Math.round(plan.price.yearly / 12) : plan.price.monthly}
                      </motion.span>
                    </AnimatePresence>
                    <span className="text-sm text-muted-foreground">/month</span>
                  </div>
                  {annual && (
                    <p className="mt-1 text-xs text-muted-foreground">
                      ${plan.price.yearly} billed annually
                    </p>
                  )}
                </div>

                <ul className="mt-8 space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm">
                      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10">
                        <Check className="h-3 w-3 text-primary" />
                      </span>
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>

                {plan.name === 'Enterprise' ? (
                  <Link
                    href="/contact"
                    className="mt-8 flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-border/60 bg-card/50 text-sm font-medium text-foreground transition-all hover:bg-accent hover:shadow-sm"
                  >
                    {plan.cta}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                ) : (
                  <Link
                    href="/register"
                    className={`mt-8 flex h-12 w-full items-center justify-center gap-2 rounded-xl text-sm font-medium transition-all ${
                      plan.popular
                        ? 'bg-gradient-to-r from-primary to-purple-600 text-primary-foreground shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 hover:brightness-110'
                        : 'border border-border/60 bg-card/50 text-foreground hover:bg-accent hover:shadow-sm'
                    }`}
                  >
                    {plan.cta}
                    {plan.popular && <ArrowRight className="h-4 w-4" />}
                  </Link>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Money-back guarantee */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="mt-12 text-center"
        >
          <div className="inline-flex items-center gap-3 rounded-2xl border border-border/40 bg-card/30 px-6 py-4">
            <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-success/10">
              <ShieldCheck className="h-5 w-5 text-success" />
            </div>
            <div className="text-left">
              <p className="text-sm font-medium">14-day money-back guarantee</p>
              <p className="text-xs text-muted-foreground">
                No questions asked. If you&apos;re not satisfied, we&apos;ll refund your first payment.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
