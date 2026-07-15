'use client'

import { motion } from 'framer-motion'
import { DollarSign, TrendingUp, BarChart3, PieChart, ArrowUpRight, ArrowDownRight } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, KpiCard, Badge, Button } from '@startos/ui'
import { valuationData } from '@/lib/mock-data'

const methods = [valuationData.dcf, valuationData.comparable, valuationData.vcMethod, valuationData.scorecard]

export default function ValuationPage() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.15 }} className="space-y-5 lg:space-y-6">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-500 to-pink-600 shadow-lg shadow-purple-500/20">
          <DollarSign className="h-5 w-5 text-white" />
        </div>
        <div>
          <h1 className="text-xl lg:text-2xl font-semibold tracking-tight">Valuation</h1>
          <p className="text-sm text-muted-foreground/60">AI-powered startup valuation using multiple methodologies</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-5">
        <Card gradient>
          <CardContent className="flex flex-col items-center justify-center py-8">
            <p className="text-xs font-medium text-muted-foreground/60 uppercase tracking-wider mb-2">Weighted Average Valuation</p>
            <motion.p initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: 'spring', stiffness: 200 }} className="text-4xl lg:text-5xl font-bold text-foreground">
              ${(valuationData.average / 1e6).toFixed(2)}M
            </motion.p>
            <p className="text-xs text-muted-foreground/50 mt-2">Across {methods.length} valuation methods</p>
            <div className="flex items-center gap-2 mt-4">
              <Badge variant="success" size="md" dot>Fair value range</Badge>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Valuation Methods</CardTitle>
            <CardDescription>How we calculated your startup&apos;s worth</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {methods.map((method, i) => (
              <motion.div key={method.name} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.025 }}>
                <div className="rounded-xl bg-accent/30 p-3.5 border border-border/20">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-foreground">{method.name}</span>
                    <div className="flex items-center gap-1">
                      <span className="text-base font-bold text-foreground">${(method.value / 1e6).toFixed(1)}M</span>
                      <Badge variant={method.confidence === 'High' ? 'success' : method.confidence === 'Moderate' ? 'warning' : 'outline'} size="sm">{method.confidence}</Badge>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground/60">{method.description}</p>
                </div>
              </motion.div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Valuation Metrics</CardTitle>
          <CardDescription>Key metrics used in valuation models</CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'ARR Multiple', value: '8.2x', desc: 'Based on 6 comparable SaaS companies' },
            { label: 'Growth Rate', value: '23.5%', desc: 'Month-over-month revenue growth' },
            { label: 'Discount Rate', value: '25%', desc: 'Startup risk-adjusted discount rate' },
            { label: 'Exit Value', value: '$85M', desc: 'Projected exit in 5 years' },
          ].map((m, i) => (
            <motion.div key={m.label} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.02 }} className="rounded-xl bg-accent/20 p-4 border border-border/20">
              <p className="text-xs text-muted-foreground/60">{m.label}</p>
              <p className="text-lg font-bold text-foreground mt-1">{m.value}</p>
              <p className="text-[10px] text-muted-foreground/50 mt-0.5">{m.desc}</p>
            </motion.div>
          ))}
        </CardContent>
      </Card>
    </motion.div>
  )
}
