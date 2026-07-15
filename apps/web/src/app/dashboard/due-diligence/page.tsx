'use client'

import { motion } from 'framer-motion'
import { BookOpen, CheckCircle2, Clock, AlertTriangle } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, Badge } from '@startos/ui'
import { cn } from '@/lib/utils/cn'
import { dueDiligenceData } from '@/lib/mock-data'

export default function DueDiligencePage() {
  const sections = [dueDiligenceData.completed, dueDiligenceData.inProgress, dueDiligenceData.issues]

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.15 }} className="space-y-5 lg:space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-500 to-pink-600 shadow-lg shadow-rose-500/20">
            <BookOpen className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-xl lg:text-2xl font-semibold tracking-tight">Due Diligence</h1>
            <p className="text-sm text-muted-foreground/60">Automated due diligence checklist and document management</p>
          </div>
        </div>
        <Badge variant="warning" size="md" dot>{dueDiligenceData.issues.items.length} items need attention</Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-5">
        {sections.map((section) => (
          <Card key={section.name} className={cn(
            'h-full',
            section.status === 'issue' ? 'border-l-destructive/30 border-l-2' :
            section.status === 'in-progress' ? 'border-l-warning/30 border-l-2' :
            'border-l-success/30 border-l-2',
          )}>
            <CardHeader className="flex-row items-center gap-2 pb-2">
              <div className={cn(
                'flex h-7 w-7 items-center justify-center rounded-lg',
                section.status === 'completed' ? 'bg-success/10 text-success' :
                section.status === 'in-progress' ? 'bg-warning/10 text-warning' : 'bg-destructive/10 text-destructive',
              )}>
                {section.status === 'completed' ? <CheckCircle2 className="h-3.5 w-3.5" /> :
                 section.status === 'in-progress' ? <Clock className="h-3.5 w-3.5" /> : <AlertTriangle className="h-3.5 w-3.5" />}
              </div>
              <div>
                <CardTitle>{section.name}</CardTitle>
                <CardDescription>{section.items.length} items</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="space-y-1">
              {section.items.map((item, i) => (
                <motion.div key={item} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.02 }}
                  className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-xs text-foreground/70 hover:bg-accent/30 transition-colors cursor-pointer">
                  <span className={cn('h-1.5 w-1.5 rounded-full shrink-0',
                    section.status === 'completed' ? 'bg-success' :
                    section.status === 'in-progress' ? 'bg-warning' : 'bg-destructive')} />
                  {item}
                </motion.div>
              ))}
            </CardContent>
          </Card>
        ))}
      </div>
    </motion.div>
  )
}


