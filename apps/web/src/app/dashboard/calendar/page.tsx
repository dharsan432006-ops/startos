'use client'

import { motion } from 'framer-motion'
import { Calendar, ChevronLeft, ChevronRight, Plus } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent, Badge, Button } from '@startos/ui'
import { calendarEvents } from '@/lib/mock-data'

const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const monthDays = Array.from({ length: 30 }, (_, i) => i + 1)

export default function CalendarPage() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.15 }} className="space-y-5 lg:space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 shadow-lg shadow-indigo-500/20">
            <Calendar className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-xl lg:text-2xl font-semibold tracking-tight">Calendar</h1>
            <p className="text-sm text-muted-foreground/60">Schedule and manage your events</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon-sm"><ChevronLeft className="h-4 w-4" /></Button>
          <span className="text-sm font-medium min-w-[120px] text-center">July 2026</span>
          <Button variant="outline" size="icon-sm"><ChevronRight className="h-4 w-4" /></Button>
          <Button size="sm" leftIcon={<Plus className="h-3.5 w-3.5" />}>Add Event</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-4 lg:gap-5">
        <Card>
          <CardContent>
            <div className="grid grid-cols-7 gap-px">
              {days.map((d) => (
                <div key={d} className="p-2 text-center text-[10px] font-medium text-muted-foreground/50 uppercase tracking-wider">{d}</div>
              ))}
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={`empty-${i}`} />
              ))}
              {monthDays.map((d) => (
                <div key={d} className={cn(
                  'relative p-2 text-center text-sm rounded-lg transition-colors hover:bg-accent/40 cursor-pointer min-h-[60px]',
                  d === 15 ? 'bg-primary/10 text-primary font-semibold ring-1 ring-primary/30' : 'text-foreground/80',
                )}>
                  <span>{d}</span>
                  {calendarEvents.filter(e => parseInt(e.date.split('-')[2] ?? '0') === d).map((e) => (
                    <div key={e.title} className="mt-0.5 h-1 rounded-full bg-gradient-to-r from-primary to-purple-500 opacity-60" title={e.title} />
                  ))}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-foreground/80">Upcoming Events</h3>
          {calendarEvents.map((event, i) => (
            <motion.div key={event.title} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.015 }}>
              <Card compact>
                <div className="flex items-start gap-3">
                  <div className="flex flex-col items-center rounded-lg bg-accent/50 px-2 py-1.5 min-w-[40px]">
                    <span className="text-[10px] text-muted-foreground/60 uppercase">Jul</span>
                    <span className="text-sm font-bold text-foreground">{event.date}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground line-clamp-1">{event.title}</p>
                    <p className="text-xs text-muted-foreground/60">{event.time}</p>
                    <Badge variant="secondary" size="sm" className="mt-1">{event.type}</Badge>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

function cn(...inputs: any[]) { return inputs.filter(Boolean).join(' ') }
