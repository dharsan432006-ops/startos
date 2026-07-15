'use client'

import { motion } from 'framer-motion'
import { TrendingUp, DollarSign, Users, BarChart3, ArrowUpRight, ArrowDownRight, Calendar, Download } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, KpiCard, Badge, Button, ProgressBar } from '@startos/ui'
import { revenueChartData, burnRateData, userGrowthData } from '@/lib/mock-data'

const maxRevenue = Math.max(...revenueChartData.map((d) => d.value))
const maxBurn = Math.max(...burnRateData.map((d) => d.value))
const maxUsers = Math.max(...userGrowthData.map((d) => d.value))

const latestMRR = revenueChartData[revenueChartData.length - 1]!.value
const revenueGrowth = ((latestMRR - revenueChartData[revenueChartData.length - 2]!.value) / revenueChartData[revenueChartData.length - 2]!.value) * 100
const userGrowth = ((userGrowthData[userGrowthData.length - 1]!.value - userGrowthData[userGrowthData.length - 2]!.value) / userGrowthData[userGrowthData.length - 2]!.value) * 100
const burnReduction = ((burnRateData[0]!.value - burnRateData[burnRateData.length - 1]!.value) / burnRateData[0]!.value) * 100

export default function ForecastIQPage() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.15 }} className="space-y-5 lg:space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 shadow-lg shadow-blue-500/20">
            <TrendingUp className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-xl lg:text-2xl font-semibold tracking-tight">ForecastIQ</h1>
            <p className="text-sm text-muted-foreground/60">AI-powered revenue forecasting, burn rate analysis, and growth prediction</p>
          </div>
        </div>
        <Button variant="outline" size="sm" leftIcon={<Download className="h-3.5 w-3.5" />}>Export Report</Button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
        <KpiCard title="Projected Revenue" value={`$${latestMRR.toLocaleString()}`} change={`${revenueGrowth.toFixed(1)}% MoM`} trend="up" icon={DollarSign} iconColor="text-blue-500" iconBg="bg-blue-500/10" index={0} />
        <KpiCard title="Current MRR" value={`$${latestMRR.toLocaleString()}`} change="+12.5% MoM" trend="up" icon={BarChart3} iconColor="text-emerald-500" iconBg="bg-emerald-500/10" index={1} />
        <KpiCard title="Growth Rate" value="23.5%" change="+4.3% vs Q2" trend="up" icon={TrendingUp} iconColor="text-violet-500" iconBg="bg-violet-500/10" index={2} />
        <KpiCard title="Active Users" value={userGrowthData[userGrowthData.length - 1]!.value.toLocaleString()} change={`${userGrowth.toFixed(1)}% MoM`} trend="up" icon={Users} iconColor="text-amber-500" iconBg="bg-amber-500/10" index={3} />
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-5">
        {/* Revenue Forecast */}
        <Card className="lg:col-span-1">
          <CardHeader className="flex-row items-center justify-between">
            <div>
              <CardTitle>Revenue Forecast</CardTitle>
              <CardDescription>12-month projection</CardDescription>
            </div>
            <Badge variant="success" size="sm" dot>Growing</Badge>
          </CardHeader>
          <CardContent>
            <div className="flex h-52 items-end gap-1.5">
              {revenueChartData.map((d, i) => (
                <motion.div key={d.month} className="flex flex-1 flex-col items-center gap-1" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.02 }}>
                  <motion.div className="w-full rounded-lg bg-gradient-to-t from-blue-500/70 to-blue-400/20 transition-all duration-300" initial={{ height: 0 }} animate={{ height: `${(d.value / maxRevenue) * 100}%` }} transition={{ delay: i * 0.02, duration: 0.2 }} style={{ minHeight: '6px' }} />
                  <span className="text-[9px] font-medium text-muted-foreground/50">{d.month}</span>
                </motion.div>
              ))}
            </div>
            <div className="flex items-center justify-between mt-3 pt-3 border-t border-border/30">
              <span className="text-xs text-muted-foreground/60">${revenueChartData[0]!.value.toLocaleString()}</span>
              <span className="text-xs font-semibold text-success">${latestMRR.toLocaleString()}</span>
            </div>
          </CardContent>
        </Card>

        {/* Burn Rate */}
        <Card className="lg:col-span-1">
          <CardHeader className="flex-row items-center justify-between">
            <div>
              <CardTitle>Burn Rate</CardTitle>
              <CardDescription>Monthly spending trend</CardDescription>
            </div>
            <Badge variant="success" size="sm" dot>Declining</Badge>
          </CardHeader>
          <CardContent>
            <div className="flex h-52 items-end gap-1.5">
              {burnRateData.map((d, i) => (
                <motion.div key={d.month} className="flex flex-1 flex-col items-center gap-1" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.02 }}>
                  <motion.div className="w-full rounded-lg bg-gradient-to-t from-emerald-500/70 to-emerald-400/20 transition-all duration-300" initial={{ height: 0 }} animate={{ height: `${(d.value / maxBurn) * 100}%` }} transition={{ delay: i * 0.02, duration: 0.2 }} style={{ minHeight: '6px' }} />
                  <span className="text-[9px] font-medium text-muted-foreground/50">{d.month}</span>
                </motion.div>
              ))}
            </div>
            <div className="flex items-center justify-between mt-3 pt-3 border-t border-border/30">
              <span className="text-xs text-muted-foreground/60">${burnRateData[0]!.value.toLocaleString()}</span>
              <span className="text-xs font-semibold text-success">-{burnReduction.toFixed(1)}%</span>
              <span className="text-xs text-muted-foreground/60">${burnRateData[burnRateData.length - 1]!.value.toLocaleString()}</span>
            </div>
          </CardContent>
        </Card>

        {/* Growth Metrics */}
        <Card className="lg:col-span-1">
          <CardHeader className="flex-row items-center justify-between">
            <div>
              <CardTitle>Growth Metrics</CardTitle>
              <CardDescription>User growth trajectory</CardDescription>
            </div>
            <Badge variant="primary" size="sm" dot>Accelerating</Badge>
          </CardHeader>
          <CardContent>
            <div className="flex h-52 items-end gap-1.5">
              {userGrowthData.map((d, i) => (
                <motion.div key={d.month} className="flex flex-1 flex-col items-center gap-1" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.02 }}>
                  <motion.div className="w-full rounded-lg bg-gradient-to-t from-violet-500/70 to-violet-400/20 transition-all duration-300" initial={{ height: 0 }} animate={{ height: `${(d.value / maxUsers) * 100}%` }} transition={{ delay: i * 0.02, duration: 0.2 }} style={{ minHeight: '6px' }} />
                  <span className="text-[9px] font-medium text-muted-foreground/50">{d.month}</span>
                </motion.div>
              ))}
            </div>
            <div className="flex items-center justify-between mt-3 pt-3 border-t border-border/30">
              <span className="text-xs text-muted-foreground/60">{userGrowthData[0]!.value.toLocaleString()}</span>
              <span className="text-xs font-semibold text-violet-500">+{userGrowth.toFixed(1)}%</span>
              <span className="text-xs text-muted-foreground/60">{userGrowthData[userGrowthData.length - 1]!.value.toLocaleString()}</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Forecast Summary */}
      <Card>
        <CardHeader className="flex-row items-center justify-between">
          <div>
            <CardTitle>Forecast Summary</CardTitle>
            <CardDescription>AI-generated insights and projections</CardDescription>
          </div>
          <Badge variant="gradient" size="md"><Calendar className="h-3 w-3" /> Updated today</Badge>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { label: 'Q3 2026 Projected Revenue', value: '$195,000', change: '+18.2%', desc: 'Based on current growth trajectory and market conditions' },
            { label: 'Runway Estimate', value: '31 months', change: '+3 months', desc: 'At current burn rate of $68K/month with $2.1M reserves' },
            { label: 'Breakeven Target', value: 'Q2 2027', change: 'On track', desc: 'Projected at $185K MRR with current expense structure' },
          ].map((item, i) => (
            <motion.div key={item.label} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.02 }} className="rounded-xl bg-accent/30 p-4 border border-border/20">
              <p className="text-xs text-muted-foreground/60">{item.label}</p>
              <p className="text-xl font-semibold text-foreground mt-1">{item.value}</p>
              <p className="text-xs text-success mt-0.5">{item.change}</p>
              <p className="text-[10px] text-muted-foreground/50 mt-1">{item.desc}</p>
            </motion.div>
          ))}
        </CardContent>
      </Card>
    </motion.div>
  )
}
