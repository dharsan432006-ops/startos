'use client'

import { motion } from 'framer-motion'
import { Mail, Star, Clock, Send, Archive, Trash2, Plus } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, Badge, Button, Avatar } from '@startos/ui'
import { emailInbox } from '@/lib/mock-data'

export default function EmailPage() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.15 }} className="space-y-5 lg:space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-pink-500 to-rose-600 shadow-lg shadow-pink-500/20">
            <Mail className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-xl lg:text-2xl font-semibold tracking-tight">Email</h1>
            <p className="text-sm text-muted-foreground/60">AI-powered email assistant</p>
          </div>
        </div>
        <Button size="sm" leftIcon={<Plus className="h-3.5 w-3.5" />}>Compose</Button>
      </div>

      <div className="grid grid-cols-[220px_1fr] gap-4 lg:gap-5">
        <div className="space-y-1">
          {[{ label: 'Inbox', icon: Mail, count: emailInbox.length }, { label: 'Starred', icon: Star, count: 3 }, { label: 'Snoozed', icon: Clock, count: 0 }, { label: 'Sent', icon: Send, count: 12 }, { label: 'Archive', icon: Archive, count: 0 }, { label: 'Trash', icon: Trash2, count: 1 }].map((f) => (
            <button key={f.label} className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-foreground/70 hover:bg-accent/50 transition-colors">
              <f.icon className="h-4 w-4" strokeWidth={1.5} />
              <span className="flex-1 text-left">{f.label}</span>
              {f.count > 0 && <Badge variant="secondary" size="sm">{f.count}</Badge>}
            </button>
          ))}
        </div>

        <div className="space-y-2">
          {emailInbox.map((email, i) => (
            <motion.div key={email.id} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.02 }}>
              <Card hover compact className="cursor-pointer">
                <div className="flex items-start gap-3">
                  <Avatar name={email.from} size="sm" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-foreground line-clamp-1">{email.from}</span>
                      <span className="text-[10px] text-muted-foreground/40">{email.time}</span>
                      {email.urgent && <span className="h-1.5 w-1.5 rounded-full bg-destructive shrink-0" />}
                    </div>
                    <p className="text-sm text-foreground/80 line-clamp-1">{email.subject}</p>
                    <p className="text-xs text-muted-foreground/60 line-clamp-1">{email.preview}</p>
                  </div>
                  <Star className="h-3.5 w-3.5 shrink-0 text-muted-foreground/30 hover:text-warning transition-colors cursor-pointer mt-1" strokeWidth={1.5} />
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
