'use client'

import { motion } from 'framer-motion'
import { Crosshair, TrendingUp, Users, Globe, BarChart3 } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, Badge, ProgressBar } from '@startos/ui'
import { competitorTrackerData } from '@/lib/mock-data'

export default function CompetitorTrackerPage() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.15 }} className="space-y-5 lg:space-y-6">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-red-500 to-rose-600 shadow-lg shadow-red-500/20">
          <Crosshair className="h-5 w-5 text-white" />
        </div>
        <div>
          <h1 className="text-xl lg:text-2xl font-semibold tracking-tight">Competitor Tracker</h1>
          <p className="text-sm text-muted-foreground/60">Real-time competitive intelligence and monitoring</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
        {[{ label: 'Competitors Tracked', value: competitorTrackerData.length.toString(), icon: Crosshair, color: 'from-red-500 to-rose-600' },
          { label: 'Market Position', value: competitorTrackerData.length > 0 ? '#2' : 'N/A', icon: TrendingUp, color: 'from-emerald-500 to-green-600' },
          { label: 'Avg Competitor Growth', value: '12.4%', icon: TrendingUp, color: 'from-blue-500 to-indigo-600' },
          { label: 'Total Alerts (30d)', value: '8', icon: BarChart3, color: 'from-amber-500 to-orange-600' },
        ].map((kpi, i) => (
          <motion.div key={kpi.label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.015 }}>
            <Card compact>
              <div className="flex items-center gap-3">
                <div className={cn('flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br shadow-lg shrink-0', kpi.color)}>
                  <kpi.icon className="h-4 w-4 text-white" />
                </div>
                <div>
                  <p className="text-[11px] text-muted-foreground/60">{kpi.label}</p>
                  <p className="text-lg font-bold text-foreground">{kpi.value}</p>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="space-y-3">
        {competitorTrackerData.map((comp, i) => (
          <motion.div key={comp.id} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.015 }}>
            <Card hover compact>
              <div className="flex items-center gap-4">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-muted to-accent shadow-sm">
                  <span className="text-sm font-bold text-foreground/70">{comp.name[0]}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-foreground">{comp.name}</span>
                    <Badge variant="secondary" size="sm">{comp.market}</Badge>
                    {comp.funding && <span className="text-[10px] text-muted-foreground/50">{comp.funding}</span>}
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <ProgressBar value={comp.marketShare} variant="primary" size="sm" className="flex-1 max-w-[120px]" />
                    <span className="text-[10px] text-muted-foreground/50">{comp.marketShare}% market share</span>
                  </div>
                </div>
                <div className="text-right">
                  <p className={cn('text-xs font-semibold', comp.trend === 'up' ? 'text-success' : comp.trend === 'down' ? 'text-destructive' : 'text-muted-foreground/60')}>
                    {comp.trend === 'up' ? '↑' : comp.trend === 'down' ? '↓' : '→'} {comp.growth}
                  </p>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}

function cn(...inputs: any[]) { return inputs.filter(Boolean).join(' ') }
