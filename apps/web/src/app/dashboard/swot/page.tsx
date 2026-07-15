'use client'

import { motion } from 'framer-motion'
import { Target, Shield, Zap, AlertTriangle, Lightbulb, TrendingUp, ArrowUpRight, ArrowDownRight } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, Badge } from '@startos/ui'
import { swotData } from '@/lib/mock-data'

const sectionConfig = [
  { key: 'strengths' as const, icon: Zap, color: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20', label: 'Strengths', borderColor: 'border-l-emerald-500/30' },
  { key: 'weaknesses' as const, icon: Shield, color: 'bg-red-500/10 text-red-500 border-red-500/20', label: 'Weaknesses', borderColor: 'border-l-red-500/30' },
  { key: 'opportunities' as const, icon: TrendingUp, color: 'bg-blue-500/10 text-blue-500 border-blue-500/20', label: 'Opportunities', borderColor: 'border-l-blue-500/30' },
  { key: 'threats' as const, icon: AlertTriangle, color: 'bg-orange-500/10 text-orange-500 border-orange-500/20', label: 'Threats', borderColor: 'border-l-orange-500/30' },
]

export default function SwotPage() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.15 }} className="space-y-5 lg:space-y-6">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-500 to-orange-500 shadow-lg shadow-amber-500/20">
          <Target className="h-5 w-5 text-white" />
        </div>
        <div>
          <h1 className="text-xl lg:text-2xl font-semibold tracking-tight">SWOT Generator</h1>
          <p className="text-sm text-muted-foreground/60">AI-powered strategic analysis of your startup&apos;s position</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-5">
        {sectionConfig.map((section) => {
          const items = swotData[section.key]
          const Icon = section.icon
          return (
            <Card key={section.key} className="border-l-2" style={{ borderLeftColor: section.key === 'strengths' ? 'var(--success)' : section.key === 'weaknesses' ? 'var(--destructive)' : section.key === 'opportunities' ? 'var(--primary)' : 'var(--warning)' }}>
              <CardHeader className="flex-row items-center gap-2">
                <div className={cn('flex h-8 w-8 items-center justify-center rounded-lg', section.color.split(' ').slice(0, 2).join(' '))}>
                  <Icon className="h-4 w-4" strokeWidth={1.5} />
                </div>
                <div>
                  <CardTitle>{section.label}</CardTitle>
                  <CardDescription>{items.length} items identified</CardDescription>
                </div>
              </CardHeader>
              <CardContent className="space-y-2.5">
                {items.map((item, i) => (
                  <motion.div key={item.title} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.015 }} className="rounded-xl bg-accent/30 p-3.5 border border-border/20">
                    <p className="text-sm font-medium text-foreground">{item.title}</p>
                    <p className="text-xs text-muted-foreground/70 mt-1 leading-relaxed">{item.description}</p>
                  </motion.div>
                ))}
              </CardContent>
            </Card>
          )
        })}
      </div>
    </motion.div>
  )
}

function cn(...inputs: any[]) { return inputs.filter(Boolean).join(' ') }
