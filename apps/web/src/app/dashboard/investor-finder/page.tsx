'use client'

import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Users, Search, Filter, MapPin, Briefcase, DollarSign, Building, Sparkles, ExternalLink, ChevronDown } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, Badge, Button, Input, Avatar } from '@startos/ui'
import { investors } from '@/lib/mock-data'

const stageFilters = ['All Stages', 'Pre-Seed', 'Seed', 'Series A', 'Series B', 'Growth']
const focusFilters = ['All Focus', 'AI/ML', 'Enterprise', 'SaaS', 'Consumer', 'Fintech']

export default function InvestorFinderPage() {
  const [search, setSearch] = useState('')
  const [stage, setStage] = useState('All Stages')
  const [focus, setFocus] = useState('All Focus')

  const filtered = useMemo(() =>
    investors.filter((inv) => {
      const matchesSearch = inv.name.toLowerCase().includes(search.toLowerCase()) || inv.focus.toLowerCase().includes(search.toLowerCase())
      const matchesStage = stage === 'All Stages' || inv.stage.includes(stage)
      const matchesFocus = focus === 'All Focus' || inv.focus.includes(focus)
      return matchesSearch && matchesStage && matchesFocus
    }), [search, stage, focus])

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.15 }} className="space-y-5 lg:space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-green-600 shadow-lg shadow-emerald-500/20">
            <Users className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-xl lg:text-2xl font-semibold tracking-tight">Investor Finder</h1>
            <p className="text-sm text-muted-foreground/60">Find and match with the perfect investors for your startup</p>
          </div>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1">
          <Input
            icon={<Search className="h-4 w-4" />}
            placeholder="Search investors by name, firm, or focus..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex gap-2">
          <select value={stage} onChange={(e) => setStage(e.target.value)}
            className="h-10 rounded-xl border border-input bg-background/50 px-3 text-sm text-muted-foreground/70 outline-none hover:border-ring/40 focus-visible:ring-2 focus-visible:ring-ring transition-all cursor-pointer">
            {stageFilters.map(s => <option key={s}>{s}</option>)}
          </select>
          <select value={focus} onChange={(e) => setFocus(e.target.value)}
            className="h-10 rounded-xl border border-input bg-background/50 px-3 text-sm text-muted-foreground/70 outline-none hover:border-ring/40 focus-visible:ring-2 focus-visible:ring-ring transition-all cursor-pointer">
            {focusFilters.map(f => <option key={f}>{f}</option>)}
          </select>
        </div>
      </div>

      <p className="text-xs text-muted-foreground/50">Showing {filtered.length} of {investors.length} investors</p>

      {/* Investor Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
        {filtered.map((inv, i) => (
          <motion.div key={inv.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.025 }}>
            <Card hover className="h-full">
              <CardHeader className="pb-2">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary/15 to-primary/5 text-sm font-semibold text-primary">
                      {inv.name.split(' ').map(n => n[0]).slice(0, 2).join('')}
                    </div>
                    <div>
                      <CardTitle>{inv.name}</CardTitle>
                      <p className="text-xs text-muted-foreground/60 mt-0.5">{inv.focus}</p>
                    </div>
                  </div>
                  <Badge variant={inv.matchScore >= 85 ? 'success' : inv.matchScore >= 75 ? 'warning' : 'outline'} size="sm">
                    {inv.matchScore}% match
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2 mb-3">
                  <div className="flex items-center gap-1 rounded-lg bg-accent/40 px-2 py-1 text-[10px] text-muted-foreground/70">
                    <Briefcase className="h-3 w-3" strokeWidth={1.5} />
                    {inv.stage}
                  </div>
                  <div className="flex items-center gap-1 rounded-lg bg-accent/40 px-2 py-1 text-[10px] text-muted-foreground/70">
                    <DollarSign className="h-3 w-3" strokeWidth={1.5} />
                    {inv.checkSize}
                  </div>
                  <div className="flex items-center gap-1 rounded-lg bg-accent/40 px-2 py-1 text-[10px] text-muted-foreground/70">
                    <MapPin className="h-3 w-3" strokeWidth={1.5} />
                    {inv.location}
                  </div>
                  <div className="flex items-center gap-1 rounded-lg bg-accent/40 px-2 py-1 text-[10px] text-muted-foreground/70">
                    <Building className="h-3 w-3" strokeWidth={1.5} />
                    {inv.portfolioCount} portfolio
                  </div>
                </div>
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {inv.notablePortfolio.slice(0, 3).map((p) => (
                    <Badge key={p} variant="secondary" size="sm">{p}</Badge>
                  ))}
                </div>
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground/50">Match Score</span>
                    <span className={cn('font-semibold', inv.matchScore >= 85 ? 'text-success' : inv.matchScore >= 75 ? 'text-warning' : 'text-muted-foreground')}>{inv.matchScore}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                    <motion.div
                      className={cn('h-full rounded-full', inv.matchScore >= 85 ? 'bg-success' : inv.matchScore >= 75 ? 'bg-warning' : 'bg-muted-foreground/30')}
                      initial={{ width: 0 }} animate={{ width: `${inv.matchScore}%` }} transition={{ duration: 0.25, delay: i * 0.02 }}
                    />
                  </div>
                </div>
                <Button variant="primary" size="sm" className="w-full mt-3">
                  <ExternalLink className="h-3.5 w-3.5" /> View Profile
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {filtered.length === 0 && (
        <Card className="py-12">
          <div className="flex flex-col items-center text-center">
            <Users className="mb-3 h-10 w-10 text-muted-foreground/30" />
            <p className="text-sm font-medium text-foreground">No investors match your search</p>
            <p className="text-xs text-muted-foreground/60 mt-1">Try adjusting your filters or search terms</p>
          </div>
        </Card>
      )}
    </motion.div>
  )
}

function cn(...inputs: any[]) { return inputs.filter(Boolean).join(' ') }
