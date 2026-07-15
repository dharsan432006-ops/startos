'use client'

import { motion } from 'framer-motion'
import { LineChart, DollarSign, TrendingDown, PiggyBank, ArrowUpRight, ArrowDownRight } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, KpiCard, Badge } from '@startos/ui'
import { financialData } from '@/lib/mock-data'

export default function FinancialPage() {
  const { revenueByYear, revenueStreams, currentBurnRate, cashReserves, runway } = financialData

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.15 }} className="space-y-5 lg:space-y-6">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-green-600 shadow-lg shadow-emerald-500/20">
          <LineChart className="h-5 w-5 text-white" />
        </div>
        <div>
          <h1 className="text-xl lg:text-2xl font-semibold tracking-tight">Financial Projection</h1>
          <p className="text-sm text-muted-foreground/60">AI-powered 3-statement financial models and projections</p>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
        <KpiCard title="Annual Revenue" value={`$${(revenueByYear[revenueByYear.length - 1]!.revenue / 1e6).toFixed(2)}M`} change="+37.3% YoY" trend="up" icon={DollarSign} iconColor="text-blue-500" iconBg="bg-blue-500/10" />
        <KpiCard title="Cash Reserves" value={`$${(cashReserves / 1e6).toFixed(1)}M`} change="+15% YoY" trend="up" icon={PiggyBank} iconColor="text-emerald-500" iconBg="bg-emerald-500/10" />
        <KpiCard title="Burn Rate" value={`$${currentBurnRate.toLocaleString()}`} change="-5.6% MoM" trend="down" icon={TrendingDown} iconColor="text-amber-500" iconBg="bg-amber-500/10" />
        <KpiCard title="Runway" value={`${runway / currentBurnRate} months`} change="+3 months" trend="up" icon={PiggyBank} iconColor="text-violet-500" iconBg="bg-violet-500/10" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-5">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Revenue by Year</CardTitle>
            <CardDescription>Annual financial performance</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex h-52 items-end gap-4">
              {revenueByYear.map((y, i) => {
                const max = Math.max(...revenueByYear.map(r => r.revenue))
                return (
                  <div key={y.year} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                    <div className="flex gap-1 w-full items-end h-40">
                      <motion.div initial={{ height: 0 }} animate={{ height: `${(y.revenue / max) * 100}%` }} transition={{ delay: i * 0.03, duration: 0.2 }} className="flex-1 rounded-lg bg-gradient-to-t from-blue-500/70 to-blue-400/30" />
                      <motion.div initial={{ height: 0 }} animate={{ height: `${(y.expenses / max) * 100}%` }} transition={{ delay: i * 0.03 + 0.1, duration: 0.2 }} className="flex-1 rounded-lg bg-gradient-to-t from-amber-500/70 to-amber-400/30" />
                    </div>
                    <span className="text-xs font-medium text-foreground">{y.year}</span>
                    <div className="flex items-center gap-2 text-[9px] text-muted-foreground/50">
                      <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-blue-500" /> Rev</span>
                      <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-amber-500" /> Exp</span>
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Revenue Streams</CardTitle>
            <CardDescription>Breakdown by source</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {revenueStreams.map((stream, i) => (
              <motion.div key={stream.name} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.02 }}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs text-foreground/80">{stream.name}</span>
                  <span className="text-xs font-semibold text-foreground">{stream.percentage}%</span>
                </div>
                <div className="h-2 rounded-full bg-muted overflow-hidden">
                  <motion.div initial={{ width: 0 }} animate={{ width: `${stream.percentage}%` }} transition={{ duration: 0.2, delay: i * 0.02 }}
                    className={cn('h-full rounded-full', i === 0 ? 'bg-primary' : i === 1 ? 'bg-blue-500' : i === 2 ? 'bg-emerald-500' : i === 3 ? 'bg-amber-500' : 'bg-muted-foreground/30')} />
                </div>
              </motion.div>
            ))}
          </CardContent>
        </Card>
      </div>
    </motion.div>
  )
}

function cn(...inputs: any[]) { return inputs.filter(Boolean).join(' ') }
