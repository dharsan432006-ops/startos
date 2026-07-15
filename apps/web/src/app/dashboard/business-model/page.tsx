'use client'

import { motion } from 'framer-motion'
import { PieChart, TrendingUp, Shield, Lightbulb, ArrowUpRight } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, Badge, ProgressBar } from '@startos/ui'
import { businessModelData } from '@/lib/mock-data'

export default function BusinessModelPage() {
  const { revenueStreams, growthScore, riskScore, recommendations } = businessModelData

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.15 }} className="space-y-5 lg:space-y-6">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-purple-600 shadow-lg shadow-violet-500/20">
          <PieChart className="h-5 w-5 text-white" />
        </div>
        <div>
          <h1 className="text-xl lg:text-2xl font-semibold tracking-tight">Business Model</h1>
          <p className="text-sm text-muted-foreground/60">AI-powered business model analysis and optimization</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-5">
        <Card gradient>
          <CardContent className="flex flex-col items-center justify-center py-6">
            <p className="text-xs font-medium text-muted-foreground/60 uppercase tracking-wider mb-2">Growth Score</p>
            <div className="relative">
              <svg className="h-24 w-24" viewBox="0 0 120 120">
                <circle cx="60" cy="60" r="54" fill="none" stroke="hsl(228 12% 15%)" strokeWidth="8" />
                <motion.circle cx="60" cy="60" r="54" fill="none" stroke="hsl(262 83% 62%)" strokeWidth="8" strokeLinecap="round"
                  initial={{ pathLength: 0 }} animate={{ pathLength: growthScore / 100 }} transition={{ duration: 1, ease: 'easeOut' }}
                  style={{ rotate: -90, transformOrigin: 'center' }} />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-2xl font-bold text-foreground">{growthScore}</span>
              </div>
            </div>
            <Badge variant="success" size="sm" className="mt-3">High Growth Potential</Badge>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Revenue Streams</CardTitle>
            <CardDescription>Income breakdown by source</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {revenueStreams.map((s, i) => (
              <div key={s.name}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs text-foreground/80">{s.name}</span>
                  <span className="text-xs font-semibold text-foreground">{s.percentage}%</span>
                </div>
                <div className="h-2 rounded-full bg-muted overflow-hidden">
                  <motion.div initial={{ width: 0 }} animate={{ width: `${s.percentage}%` }} transition={{ duration: 0.2, delay: i * 0.02 }}
                    className={cn('h-full rounded-full', i === 0 ? 'bg-primary' : i === 1 ? 'bg-blue-500' : i === 2 ? 'bg-emerald-500' : i === 3 ? 'bg-amber-500' : 'bg-violet-500')} />
                </div>
                <p className="text-[10px] text-muted-foreground/50 mt-0.5">{s.description}</p>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Risk Assessment</CardTitle>
            <CardDescription>Business model risk analysis</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-center py-4">
              <div className={cn('flex h-16 w-16 items-center justify-center rounded-full text-lg font-bold',
                riskScore === 'Low' ? 'bg-success/10 text-success' :
                riskScore === 'Medium' ? 'bg-warning/10 text-warning' : 'bg-destructive/10 text-destructive')}>
                <Shield className="h-7 w-7" strokeWidth={1.5} />
              </div>
            </div>
            <div className="text-center">
              <Badge variant={riskScore === 'Low' ? 'success' : riskScore === 'Medium' ? 'warning' : 'destructive'} size="md">
                {riskScore} Risk
              </Badge>
              <p className="text-xs text-muted-foreground/60 mt-2">Your business model shows strong fundamentals with diversified revenue streams</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>AI Recommendations</CardTitle>
          <CardDescription>Strategic suggestions to optimize your business model</CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {recommendations.map((r, i) => (
            <motion.div key={r.title} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.015 }}
              className="flex items-start gap-3 rounded-xl bg-accent/30 p-3.5 border border-border/20">
              <Lightbulb className="h-4 w-4 text-primary mt-0.5 shrink-0" strokeWidth={1.5} />
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm font-medium text-foreground">{r.title}</span>
                  <Badge variant={r.impact === 'High' ? 'destructive' : r.impact === 'Medium' ? 'warning' : 'outline'} size="sm">{r.impact}</Badge>
                </div>
                <p className="text-xs text-muted-foreground/70">{r.description}</p>
              </div>
            </motion.div>
          ))}
        </CardContent>
      </Card>
    </motion.div>
  )
}

function cn(...inputs: any[]) { return inputs.filter(Boolean).join(' ') }
