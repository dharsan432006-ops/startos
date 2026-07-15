'use client'

import { motion } from 'framer-motion'
import { CheckSquare, Clock, CheckCircle2, Plus, Filter, ArrowUpRight, Calendar, User } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, Badge, Button, Input } from '@startos/ui'
import { tasks } from '@/lib/mock-data'

const statusColors = {
  'todo': 'bg-muted-foreground/20',
  'in-progress': 'bg-primary/20',
  'done': 'bg-success/20',
}

const priorityColors = {
  High: 'text-destructive border-destructive/20 bg-destructive/5',
  Medium: 'text-warning border-warning/20 bg-warning/5',
  Low: 'text-muted-foreground border-border/30 bg-muted/20',
}

export default function TasksPage() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.15 }} className="space-y-5 lg:space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 shadow-lg shadow-blue-500/20">
            <CheckSquare className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-xl lg:text-2xl font-semibold tracking-tight">Tasks</h1>
            <p className="text-sm text-muted-foreground/60">{tasks.filter(t => t.status !== 'done').length} tasks remaining</p>
          </div>
        </div>
        <Button size="sm" leftIcon={<Plus className="h-3.5 w-3.5" />}>Add Task</Button>
      </div>

      <div className="flex items-center gap-2">
        <Input icon={<Filter className="h-3.5 w-3.5" />} placeholder="Filter tasks..." className="max-w-xs" />
        <div className="flex gap-1.5">
          {['All', 'High', 'Medium', 'Low'].map(p => (
            <button key={p} className={cn('rounded-lg px-2.5 py-1.5 text-xs font-medium transition-all', p === 'All' ? 'bg-primary/10 text-primary' : 'text-muted-foreground/60 hover:bg-accent/50')}>{p}</button>
          ))}
        </div>
      </div>

      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border/30">
                  <th className="px-4 lg:px-6 pt-4 pb-3 text-left text-xs font-medium text-muted-foreground/60 uppercase tracking-wider w-8"></th>
                  <th className="px-2 pt-4 pb-3 text-left text-xs font-medium text-muted-foreground/60 uppercase tracking-wider">Task</th>
                  <th className="px-2 pt-4 pb-3 text-left text-xs font-medium text-muted-foreground/60 uppercase tracking-wider">Status</th>
                  <th className="px-2 pt-4 pb-3 text-left text-xs font-medium text-muted-foreground/60 uppercase tracking-wider">Priority</th>
                  <th className="px-2 pt-4 pb-3 text-left text-xs font-medium text-muted-foreground/60 uppercase tracking-wider">Assignee</th>
                  <th className="px-4 lg:px-6 pt-4 pb-3 text-right text-xs font-medium text-muted-foreground/60 uppercase tracking-wider">Due</th>
                </tr>
              </thead>
              <tbody>
                {tasks.map((task, i) => (
                  <motion.tr key={task.id} initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.015 }}
                    className="border-b border-border/10 last:border-0 hover:bg-accent/20 transition-colors cursor-pointer">
                    <td className="px-4 lg:px-6 py-3.5">
                      <div className={cn('flex h-5 w-5 items-center justify-center rounded-md border',
                        task.status === 'done' ? 'bg-success/10 border-success/30 text-success' : 'border-border/40 hover:border-primary/40')}>
                        {task.status === 'done' && <CheckCircle2 className="h-3.5 w-3.5" />}
                      </div>
                    </td>
                    <td className="px-2 py-3.5">
                      <span className={cn('text-sm', task.status === 'done' ? 'line-through text-muted-foreground/50' : 'text-foreground')}>{task.title}</span>
                    </td>
                    <td className="px-2 py-3.5">
                      <span className={cn('inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-[10px] font-medium',
                        task.status === 'done' ? 'bg-success/10 text-success' :
                        task.status === 'in-progress' ? 'bg-primary/10 text-primary' : 'bg-muted/30 text-muted-foreground')}>
                        {task.status === 'in-progress' ? <Clock className="h-3 w-3" /> : task.status === 'done' ? <CheckCircle2 className="h-3 w-3" /> : <Clock className="h-3 w-3" />}
                        {task.status}
                      </span>
                    </td>
                    <td className="px-2 py-3.5">
                      <span className={cn('rounded-md px-2 py-0.5 text-[10px] font-medium border', priorityColors[task.priority])}>{task.priority}</span>
                    </td>
                    <td className="px-2 py-3.5">
                      <span className="flex items-center gap-1.5 text-xs text-muted-foreground/70">
                        <User className="h-3 w-3" strokeWidth={1.5} /> {task.assignee}
                      </span>
                    </td>
                    <td className="px-4 lg:px-6 py-3.5 text-right">
                      <span className="flex items-center justify-end gap-1 text-xs text-muted-foreground/60">
                        <Calendar className="h-3 w-3" strokeWidth={1.5} /> {task.due}
                      </span>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}

function cn(...inputs: any[]) { return inputs.filter(Boolean).join(' ') }
