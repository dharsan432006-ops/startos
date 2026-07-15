'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    q: 'What is StartOS?',
    a: 'StartOS is an all-in-one AI operating system for modern startups. It combines 26+ AI-powered tools — from market analysis and pitch deck optimization to investor finding and financial forecasting — into a single, seamless platform.',
  },
  {
    q: 'How is StartOS different from other tools?',
    a: 'Unlike fragmented solutions, StartOS unifies everything in one ecosystem. Your data flows seamlessly between modules, AI provides cross-context insights, and you get a single source of truth for your startup operations.',
  },
  {
    q: 'Do I need technical skills to use StartOS?',
    a: 'Not at all. StartOS is designed for founders, CEOs, and operators. The AI handles the heavy lifting — you just ask questions, upload documents, and get actionable insights.',
  },
  {
    q: 'Can I try StartOS for free?',
    a: 'Yes! We offer a generous free tier that includes up to 3 team members and 5 AI modules. No credit card required.',
  },
  {
    q: 'Is my data secure?',
    a: 'Absolutely. We use enterprise-grade encryption at rest and in transit, SOC 2 compliant infrastructure, and strict access controls. Your data never trains public AI models.',
  },
  {
    q: 'Can I integrate with my existing tools?',
    a: 'Yes, StartOS offers REST and GraphQL APIs, webhooks, and native integrations with Slack, Discord, GitHub, Google Drive, Dropbox, and more.',
  },
]

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section id="faq" className="relative py-24">
      <div className="mx-auto max-w-3xl px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Frequently asked{' '}
            <span className="bg-gradient-to-r from-primary to-purple-500 bg-clip-text text-transparent">
              questions
            </span>
          </h2>
        </motion.div>

        <div className="space-y-2">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="overflow-hidden rounded-xl border border-border/50"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="flex w-full items-center justify-between px-6 py-4 text-left transition-colors hover:bg-accent/50"
              >
                <span className="font-medium">{faq.q}</span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform ${
                    openIndex === i ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <motion.div
                initial={false}
                animate={{
                  height: openIndex === i ? 'auto' : 0,
                  opacity: openIndex === i ? 1 : 0,
                }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <p className="border-t border-border/50 px-6 py-4 text-sm leading-relaxed text-muted-foreground">
                  {faq.a}
                </p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
