'use client'

import { motion } from 'framer-motion'
import { Lightbulb, Target, TrendingUp, DollarSign, BarChart3, CheckCircle } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, Badge } from '@startos/ui'
import { gtmData } from '@/lib/mock-data'

export default function GtmPage() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.15 }} className="space-y-5 lg:space-y-6">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 shadow-lg shadow-amber-500/20">
          <Lightbulb className="h-5 w-5 text-white" />
        </div>
        <div>
          <h1 className="text-xl lg:text-2xl font-semibold tracking-tight">GTM Planner</h1>
          <p className="text-sm text-muted-foreground/60">AI-powered go-to-market strategy generation</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-5">
        <Card>
          <CardHeader>
            <CardTitle>Target Markets</CardTitle>
            <CardDescription>Identified market segments</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {gtmData.targetMarkets.map((m, i) => (
              <motion.div key={m.name} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.02 }} className="rounded-xl bg-accent/30 p-3.5 border border-border/20">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium text-foreground">{m.name}</span>
                  <Badge variant="success" size="sm">{m.growthRate} growth</Badge>
                </div>
                <p className="text-xs text-muted-foreground/70">{m.description}</p>
                <p className="text-[10px] text-muted-foreground/50 mt-1">Market size: {m.size}</p>
              </motion.div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Channel Strategies</CardTitle>
            <CardDescription>Marketing and distribution channels</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {gtmData.channelStrategies.map((c, i) => (
              <motion.div key={c.channel} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.02 }} className="flex items-center gap-3 rounded-xl bg-accent/30 p-3.5 border border-border/20">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <BarChart3 className="h-4 w-4 text-primary" strokeWidth={1.5} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground">{c.channel}</p>
                  <p className="text-xs text-muted-foreground/70">{c.description}</p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-xs font-semibold text-success">{c.roi}</p>
                  <p className="text-[10px] text-muted-foreground/50">{c.budget}</p>
                </div>
              </motion.div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>GTM Phases</CardTitle>
          <CardDescription>Strategic rollout timeline</CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {gtmData.phases.map((phase, i) => (
            <motion.div key={phase.phase} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }}>
              <Card gradient className="h-full">
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-[10px] font-bold text-primary">{i + 1}</div>
                    <Badge variant="outline" size="sm">{phase.timeline}</Badge>
                  </div>
                  <CardTitle className="text-sm mt-2">{phase.phase}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-xs text-muted-foreground/70 mb-3">{phase.focus}</p>
                  <ul className="space-y-1.5">
                    {phase.milestones.map((m, mi) => (
                      <li key={mi} className="flex items-start gap-2 text-xs text-foreground/80">
                        <CheckCircle className="h-3.5 w-3.5 text-primary mt-0.5 shrink-0" strokeWidth={1.5} />
                        {m}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </CardContent>
      </Card>
    </motion.div>
  )
}
