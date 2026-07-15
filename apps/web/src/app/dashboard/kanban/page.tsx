'use client'

import { motion } from 'framer-motion'
import { Kanban, Plus } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, Badge, Button } from '@startos/ui'
import { kanbanData } from '@/lib/mock-data'

const priorityColors: Record<string, string> = {
  High: 'bg-destructive/10 text-destructive border-destructive/20',
  Medium: 'bg-warning/10 text-warning border-warning/20',
  Low: 'bg-muted/30 text-muted-foreground border-border/30',
}

export default function KanbanPage() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.15 }} className="space-y-5 lg:space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 shadow-lg shadow-amber-500/20">
            <Kanban className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-xl lg:text-2xl font-semibold tracking-tight">Kanban</h1>
            <p className="text-sm text-muted-foreground/60">Visual project management board</p>
          </div>
        </div>
        <Button size="sm" leftIcon={<Plus className="h-3.5 w-3.5" />}>Add Card</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 lg:gap-5 min-h-[60vh]">
        {kanbanData.columns.map((column) => (
          <div key={column.id} className="flex flex-col rounded-2xl border border-border/40 bg-card/50 p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-semibold text-foreground">{column.title}</h3>
                <Badge variant="secondary" size="sm">{column.cards.length}</Badge>
              </div>
            </div>
            <div className="flex-1 space-y-3">
              {column.cards.map((card, i) => (
                <motion.div key={card.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.02 }}>
                  <Card hover compact className="cursor-grab active:cursor-grabbing">
                    <div className="space-y-2">
                      <p className="text-sm font-medium text-foreground">{card.title}</p>
                      <p className="text-xs text-muted-foreground/60 line-clamp-2">{card.description}</p>
                      <div className="flex flex-wrap gap-1.5">
                        <span className={cn('rounded-md px-1.5 py-0.5 text-[10px] font-medium border', priorityColors[card.priority])}>{card.priority}</span>
                        {card.labels.map((l) => (
                          <Badge key={l} variant="secondary" size="sm">{l}</Badge>
                        ))}
                      </div>
                      <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground/50">
                        <div className="flex h-5 w-5 items-center justify-center rounded-full bg-accent/50 text-[8px] font-semibold">
                          {card.assignee.split(' ').map(n => n[0]).slice(0, 2).join('')}
                        </div>
                        {card.assignee}
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  )
}

function cn(...inputs: any[]) { return inputs.filter(Boolean).join(' ') }
