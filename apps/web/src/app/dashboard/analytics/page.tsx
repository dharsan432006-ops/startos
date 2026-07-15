'use client'

import { motion } from 'framer-motion'
import { TrendingUp, Users, DollarSign, Activity, ArrowUpRight, ArrowDownRight, Search, Filter, Download } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, KpiCard, ChartWidget, Badge, Button, ProgressBar } from '@startos/ui'
import { dashboardStats, revenueChartData, userGrowthData } from '@/lib/mock-data'

const metrics = [
  { label: 'Revenue', current: '$128,430', previous: '$114,160', change: '+12.5%', up: true, spark: [65, 72, 68, 85, 78, 90, 88, 95, 92, 98, 105, 112] },
  { label: 'Active Users', current: '2,847', previous: '2,630', change: '+8.2%', up: true, spark: [1800, 1950, 2100, 2200, 2350, 2480, 2600, 2700, 2847, 2950, 3100, 3250] },
  { label: 'MRR', current: '$128,430', previous: '$114,160', change: '+12.5%', up: true, spark: [82, 88, 95, 102, 108, 112, 118, 122, 128, 135, 142, 148] },
  { label: 'Growth Rate', current: '23.5%', previous: '19.2%', change: '+4.3pp', up: true, spark: [12, 14, 16, 18, 19, 21, 22, 23.5, 24, 25, 26, 27] },
]

const metricsTableData = [
  { metric: 'MRR', current: '$128,430', previous: '$114,160', change: '+12.5%', up: true },
  { metric: 'ARR', current: '$1.54M', previous: '$1.37M', change: '+15.3%', up: true },
  { metric: 'Active Users', current: '2,847', previous: '2,630', change: '+8.2%', up: true },
  { metric: 'Churn Rate', current: '2.1%', previous: '2.6%', change: '-0.5%', up: true },
  { metric: 'CAC', current: '$1,200', previous: '$1,350', change: '-11.1%', up: true },
  { metric: 'LTV', current: '$14,400', previous: '$13,200', change: '+9.1%', up: true },
  { metric: 'LTV/CAC', current: '12.0x', previous: '9.8x', change: '+22.4%', up: true },
  { metric: 'Gross Margin', current: '78%', previous: '75%', change: '+3pp', up: true },
]

const maxRevenue = Math.max(...revenueChartData.map((d) => d.value))
const maxUsers = Math.max(...userGrowthData.map((d) => d.value))

export default function AnalyticsPage() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.15 }} className="space-y-5 lg:space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-xl lg:text-2xl font-semibold tracking-tight">Analytics</h1>
          <p className="text-sm text-muted-foreground/60 mt-0.5">Track your startup&apos;s performance metrics</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" leftIcon={<Filter className="h-3.5 w-3.5" />}>Filters</Button>
          <Button variant="outline" size="sm" leftIcon={<Download className="h-3.5 w-3.5" />}>Export</Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
        {metrics.map((m, i) => (
          <KpiCard
            key={m.label}
            title={m.label}
            value={m.current}
            change={m.change}
            changeLabel="MoM"
            trend={m.up ? 'up' : 'down'}
            sparklineData={m.spark}
            index={i}
          />
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-5">
        <Card>
          <CardHeader className="flex-row items-center justify-between">
            <div>
              <CardTitle>Revenue Growth</CardTitle>
              <CardDescription>Monthly revenue trend</CardDescription>
            </div>
            <Badge variant="success" size="sm" dot>+73.7% YoY</Badge>
          </CardHeader>
          <CardContent>
            <div className="flex h-56 items-end gap-1.5">
              {revenueChartData.map((d, i) => (
                <motion.div
                  key={d.month}
                  className="flex flex-1 flex-col items-center gap-1"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.008 }}
                >
                  <motion.div
                    className="w-full rounded-lg bg-gradient-to-t from-primary/70 to-primary/20 transition-all duration-300"
                    initial={{ height: 0 }}
                    animate={{ height: `${(d.value / maxRevenue) * 100}%` }}
                    transition={{ delay: i * 0.008, duration: 0.2, ease: 'easeOut' }}
                    style={{ minHeight: '6px' }}
                  />
                  <span className="text-[9px] font-medium text-muted-foreground/50">{d.month}</span>
                </motion.div>
              ))}
            </div>
            <div className="flex items-center justify-between mt-3 pt-3 border-t border-border/30">
              <span className="text-xs text-muted-foreground/60">Start: ${revenueChartData[0]!.value.toLocaleString()}</span>
              <span className="text-xs font-semibold text-success flex items-center gap-1">
                <ArrowUpRight className="h-3 w-3" /> +73.7%
              </span>
              <span className="text-xs text-muted-foreground/60">Now: ${revenueChartData[revenueChartData.length - 1]!.value.toLocaleString()}</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex-row items-center justify-between">
            <div>
              <CardTitle>User Growth</CardTitle>
              <CardDescription>Active users over time</CardDescription>
            </div>
            <Badge variant="primary" size="sm" dot>+80.6% YoY</Badge>
          </CardHeader>
          <CardContent>
            <div className="flex h-56 items-end gap-1.5">
              {userGrowthData.map((d, i) => (
                <motion.div
                  key={d.month}
                  className="flex flex-1 flex-col items-center gap-1"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.008 }}
                >
                  <motion.div
                    className="w-full rounded-lg bg-gradient-to-t from-violet-500/70 via-violet-500/40 to-violet-500/10 transition-all duration-300"
                    initial={{ height: 0 }}
                    animate={{ height: `${(d.value / maxUsers) * 100}%` }}
                    transition={{ delay: i * 0.008, duration: 0.2, ease: 'easeOut' }}
                    style={{ minHeight: '6px' }}
                  />
                  <span className="text-[9px] font-medium text-muted-foreground/50">{d.month}</span>
                </motion.div>
              ))}
            </div>
            <div className="flex items-center justify-between mt-3 pt-3 border-t border-border/30">
              <span className="text-xs text-muted-foreground/60">Start: {userGrowthData[0]!.value.toLocaleString()}</span>
              <span className="text-xs font-semibold text-violet-500 flex items-center gap-1">
                <ArrowUpRight className="h-3 w-3" /> +80.6%
              </span>
              <span className="text-xs text-muted-foreground/60">Now: {userGrowthData[userGrowthData.length - 1]!.value.toLocaleString()}</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Metrics Table */}
      <Card>
        <CardHeader className="flex-row items-center justify-between">
          <div>
            <CardTitle>Metrics Breakdown</CardTitle>
            <CardDescription>Detailed performance metrics comparison</CardDescription>
          </div>
          <div className="flex items-center gap-2 rounded-xl border border-border/40 bg-accent/20 px-3 py-1.5">
            <Search className="h-3.5 w-3.5 text-muted-foreground/40" strokeWidth={1.5} />
            <input placeholder="Search metrics..." className="bg-transparent text-xs outline-none placeholder:text-muted-foreground/40 w-32" />
          </div>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border/30">
                <th className="pb-3 text-left text-xs font-medium text-muted-foreground/60 uppercase tracking-wider">Metric</th>
                <th className="pb-3 text-right text-xs font-medium text-muted-foreground/60 uppercase tracking-wider">Current</th>
                <th className="pb-3 text-right text-xs font-medium text-muted-foreground/60 uppercase tracking-wider">Previous</th>
                <th className="pb-3 text-right text-xs font-medium text-muted-foreground/60 uppercase tracking-wider">Change</th>
                <th className="pb-3 text-right text-xs font-medium text-muted-foreground/60 uppercase tracking-wider">Trend</th>
              </tr>
            </thead>
            <tbody>
              {metricsTableData.map((row, i) => (
                <motion.tr
                  key={row.metric}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.015 }}
                  className="border-b border-border/10 last:border-0 hover:bg-accent/20 transition-colors"
                >
                  <td className="py-3.5 text-sm font-medium text-foreground">{row.metric}</td>
                  <td className="py-3.5 text-right text-sm font-semibold text-foreground">{row.current}</td>
                  <td className="py-3.5 text-right text-sm text-muted-foreground/60">{row.previous}</td>
                  <td className={cn('py-3.5 text-right text-sm font-semibold', row.up ? 'text-success' : 'text-destructive')}>
                    {row.change}
                  </td>
                  <td className="py-3.5 text-right">
                    <span className={cn('inline-flex items-center justify-center rounded-lg px-2 py-1 text-xs font-medium', row.up ? 'bg-success/10 text-success' : 'bg-destructive/10 text-destructive')}>
                      {row.up ? <ArrowUpRight className="h-3 w-3 mr-0.5" /> : <ArrowDownRight className="h-3 w-3 mr-0.5" />}
                      {row.up ? 'Up' : 'Down'}
                    </span>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </motion.div>
  )
}

function cn(...inputs: any[]) { return inputs.filter(Boolean).join(' ') }
