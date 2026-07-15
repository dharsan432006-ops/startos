'use client'

import { motion } from 'framer-motion'
import { Search, TrendingUp, ArrowUpRight, ArrowDownRight, Building, DollarSign, BarChart3, AlertTriangle } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, Badge, Input } from '@startos/ui'
import { competitors } from '@/lib/mock-data'

export default function CompIntelPage() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.15 }} className="space-y-5 lg:space-y-6">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 shadow-lg shadow-cyan-500/20">
          <Search className="h-5 w-5 text-white" />
        </div>
        <div>
          <h1 className="text-xl lg:text-2xl font-semibold tracking-tight">CompIntel</h1>
          <p className="text-sm text-muted-foreground/60">Competitive intelligence and market positioning</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-3 lg:gap-4">
        {[
          { label: 'Competitors Tracked', value: competitors.length.toString(), icon: Building, color: 'text-blue-500', bg: 'bg-blue-500/10' },
          { label: 'Avg Market Share', value: `${(competitors.reduce((a, c) => a + c.marketShare, 0) / competitors.length).toFixed(1)}%`, icon: BarChart3, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
          { label: 'Avg Funding', value: `$${(competitors.reduce((a, c) => a + parseInt(c.funding.replace(/[^0-9]/g, '')), 0) / competitors.length).toFixed(0)}M`, icon: DollarSign, color: 'text-amber-500', bg: 'bg-amber-500/10' },
          { label: 'Threat Level', value: 'Moderate', icon: AlertTriangle, color: 'text-orange-500', bg: 'bg-orange-500/10' },
        ].map((stat, i) => (
          <motion.div key={stat.label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.02 }}
            className="rounded-2xl border border-border/50 bg-card card-shadow p-4 lg:p-5">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-medium text-muted-foreground/70">{stat.label}</p>
                <p className="text-xl font-semibold text-foreground mt-1">{stat.value}</p>
              </div>
              <div className={cn('flex h-8 w-8 items-center justify-center rounded-xl', stat.bg)}>
                <stat.icon className={cn('h-4 w-4', stat.color)} strokeWidth={1.5} />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Competitors Table */}
      <Card>
        <CardHeader className="flex-row items-center justify-between">
          <div>
            <CardTitle>Competitor Analysis</CardTitle>
            <CardDescription>Tracked companies and their market position</CardDescription>
          </div>
          <Input icon={<Search className="h-3.5 w-3.5" />} placeholder="Search competitors..." className="max-w-xs" />
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border/30">
                  {['Company', 'Pricing', 'Funding', 'Market Share', 'Key Strengths', 'Threat'].map((h) => (
                    <th key={h} className="pb-3 text-left text-xs font-medium text-muted-foreground/60 uppercase tracking-wider">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {competitors.map((comp, i) => (
                  <motion.tr key={comp.id} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.01 }} className="border-b border-border/10 last:border-0 hover:bg-accent/20 transition-colors">
                    <td className="py-3.5">
                      <div className="flex items-center gap-2">
                        <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent/50 text-[10px] font-semibold text-muted-foreground">{comp.name.charAt(0)}</div>
                        <span className="font-medium text-foreground">{comp.name}</span>
                      </div>
                    </td>
                    <td className="py-3.5 text-muted-foreground/70">{comp.pricing}</td>
                    <td className="py-3.5">{comp.funding}</td>
                    <td className="py-3.5">
                      <div className="flex items-center gap-2">
                        <div className="w-20 h-1.5 rounded-full bg-muted overflow-hidden">
                          <div className={cn('h-full rounded-full', comp.marketShare > 15 ? 'bg-destructive' : comp.marketShare > 8 ? 'bg-warning' : 'bg-success')} style={{ width: `${comp.marketShare}%` }} />
                        </div>
                        <span className="text-xs text-muted-foreground/70">{comp.marketShare}%</span>
                      </div>
                    </td>
                    <td className="py-3.5">
                      <div className="flex flex-wrap gap-1">
                        {comp.strengths.slice(0, 2).map((s) => (
                          <Badge key={s} variant="secondary" size="sm">{s}</Badge>
                        ))}
                      </div>
                    </td>
                    <td className="py-3.5">
                      <Badge variant={comp.marketShare > 15 ? 'destructive' : comp.marketShare > 8 ? 'warning' : 'success'} size="sm">
                        {comp.marketShare > 15 ? 'High' : comp.marketShare > 8 ? 'Medium' : 'Low'}
                      </Badge>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}

function cn(...inputs: any[]) { return inputs.filter(Boolean).join(' ') }
