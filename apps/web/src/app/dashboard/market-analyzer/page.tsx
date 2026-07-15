'use client'

import { motion } from 'framer-motion'
import { Globe, TrendingUp, Target, DollarSign, BarChart3, ArrowUpRight, Lightbulb, Sparkles } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, KpiCard, Badge } from '@startos/ui'
import { marketData } from '@/lib/mock-data'

export default function MarketAnalyzerPage() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.15 }} className="space-y-5 lg:space-y-6">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 shadow-lg shadow-blue-500/20">
          <Globe className="h-5 w-5 text-white" />
        </div>
        <div>
          <h1 className="text-xl lg:text-2xl font-semibold tracking-tight">Market Analyzer</h1>
          <p className="text-sm text-muted-foreground/60">TAM/SAM/SOM analysis and industry trends</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-5">
        <KpiCard title="Total Addressable Market" value={`$${(marketData.tam / 1e9).toFixed(0)}B`} change={`${marketData.tamGrowth}% CAGR`} trend="up" icon={Globe} iconColor="text-blue-500" iconBg="bg-blue-500/10" />
        <KpiCard title="Serviceable Addressable" value={`$${(marketData.sam / 1e9).toFixed(0)}B`} change={`${marketData.samGrowth}% CAGR`} trend="up" icon={Target} iconColor="text-emerald-500" iconBg="bg-emerald-500/10" />
        <KpiCard title="Serviceable Obtainable" value={`$${(marketData.som / 1e9).toFixed(0)}B`} change={`${marketData.somGrowth}% CAGR`} trend="up" icon={DollarSign} iconColor="text-violet-500" iconBg="bg-violet-500/10" />
      </div>

      {/* TAM/SAM/SOM Visual */}
      <Card>
        <CardHeader>
          <CardTitle>Market Sizing</CardTitle>
          <CardDescription>Addressable market breakdown</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="relative h-48 flex items-end justify-center gap-4">
            <div className="flex flex-col items-center gap-2">
              <motion.div initial={{ height: 0 }} animate={{ height: '100%' }} transition={{ duration: 0.25 }} className="w-32 rounded-t-2xl bg-gradient-to-t from-blue-500/80 to-blue-400/30 border border-blue-500/30" style={{ height: '100%' }} />
              <span className="text-xs font-medium text-foreground">TAM</span>
              <span className="text-[10px] text-muted-foreground/60">$150B</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <motion.div initial={{ height: 0 }} animate={{ height: '70%' }} transition={{ duration: 0.25, delay: 0.15 }} className="w-32 rounded-t-2xl bg-gradient-to-t from-emerald-500/80 to-emerald-400/30 border border-emerald-500/30" style={{ height: '70%' }} />
              <span className="text-xs font-medium text-foreground">SAM</span>
              <span className="text-[10px] text-muted-foreground/60">$45B</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <motion.div initial={{ height: 0 }} animate={{ height: '35%' }} transition={{ duration: 0.25, delay: 0.15 }} className="w-32 rounded-t-2xl bg-gradient-to-t from-violet-500/80 to-violet-400/30 border border-violet-500/30" style={{ height: '35%' }} />
              <span className="text-xs font-medium text-foreground">SOM</span>
              <span className="text-[10px] text-muted-foreground/60">$5B</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Industry Trends */}
      <Card>
        <CardHeader className="flex-row items-center justify-between">
          <div>
            <CardTitle>Industry Trends</CardTitle>
            <CardDescription>Key market movements and insights</CardDescription>
          </div>
          <Badge variant="gradient" size="sm" dot>AI-powered</Badge>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {marketData.industryTrends.map((trend, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.015 }} className="flex items-start gap-3 rounded-xl bg-accent/30 p-3.5 border border-border/20">
                <Lightbulb className="h-4 w-4 text-primary mt-0.5 shrink-0" strokeWidth={1.5} />
                <p className="text-xs text-foreground/80 leading-relaxed">{trend}</p>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
