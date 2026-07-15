'use client'

import { motion } from 'framer-motion'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from './card'
import { cn } from './utils'

interface ChartWidgetProps {
  title: string
  description?: string
  children: React.ReactNode
  className?: string
  action?: React.ReactNode
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full'
  loading?: boolean
}

const sizeClasses = {
  sm: 'col-span-1 row-span-1',
  md: 'col-span-1 md:col-span-2 row-span-1',
  lg: 'col-span-1 md:col-span-2 row-span-2',
  xl: 'col-span-1 md:col-span-3 row-span-2',
  full: 'col-span-full',
}

export function ChartWidget({ title, description, children, className, action, size = 'sm', loading }: ChartWidgetProps) {
  if (loading) {
    return (
      <div className={cn('rounded-2xl border border-border/50 bg-card card-shadow p-5', sizeClasses[size], className)}>
        <div className="space-y-3">
          <div className="skeleton-shimmer h-4 w-32 rounded" />
          <div className="skeleton-shimmer h-[200px] w-full rounded-xl" />
        </div>
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className={cn(sizeClasses[size], className)}
    >
      <Card className="h-full">
        <CardHeader className="flex-row items-center justify-between gap-2">
          <div>
            <CardTitle>{title}</CardTitle>
            {description && <CardDescription>{description}</CardDescription>}
          </div>
          {action}
        </CardHeader>
        <CardContent className="h-[calc(100%-3.5rem)]">{children}</CardContent>
      </Card>
    </motion.div>
  )
}
