'use client'

import { memo } from 'react'
import { motion } from 'framer-motion'
import { cn } from './utils'
import { TrendingUp, TrendingDown, Minus, type LucideIcon } from 'lucide-react'

interface KpiCardProps {
  title: string
  value: string | number
  change?: string
  changeLabel?: string
  trend?: 'up' | 'down' | 'neutral'
  icon?: LucideIcon
  iconColor?: string
  iconBg?: string
  sparklineData?: number[]
  className?: string
  loading?: boolean
  compact?: boolean
  index?: number
}

export const KpiCard = memo(function KpiCard({
  title,
  value,
  change,
  changeLabel,
  trend = 'up',
  icon: Icon,
  iconColor = 'text-primary',
  iconBg = 'bg-primary/10',
  sparklineData,
  className,
  loading,
  compact,
  index = 0,
}: KpiCardProps) {
  const TrendIcon = trend === 'up' ? TrendingUp : trend === 'down' ? TrendingDown : Minus
  const trendColor = trend === 'up' ? 'text-success' : trend === 'down' ? 'text-destructive' : 'text-muted-foreground'

  if (loading) {
    return (
      <div className={cn('rounded-2xl border border-border/50 bg-card card-shadow', compact ? 'p-4' : 'p-5', className)}>
        <div className="space-y-3">
          <div className="skeleton-shimmer h-3 w-20 rounded" />
          <div className="skeleton-shimmer h-7 w-28 rounded" />
          <div className="skeleton-shimmer h-3 w-24 rounded" />
        </div>
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.03, duration: 0.2, ease: 'easeOut' }}
      className={cn(
        'group relative rounded-2xl border border-border/50 bg-card card-shadow transition-all duration-300 hover:card-shadow-md hover:border-border/60',
        compact ? 'p-4' : 'p-5',
        className,
      )}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1 min-w-0">
          <p className="text-xs font-medium text-muted-foreground/70 tracking-wide">{title}</p>
          <p className={cn(
            'mt-1.5 font-semibold tracking-tight text-foreground',
            compact ? 'text-xl' : 'text-2xl',
          )}>
            {value}
          </p>
          {change && (
            <div className="mt-1.5 flex items-center gap-1.5">
              <span className={cn('inline-flex items-center gap-0.5 text-xs font-medium', trendColor)}>
                <TrendIcon className="h-3 w-3" strokeWidth={2} />
                {change}
              </span>
              {changeLabel && (
                <span className="text-[10px] text-muted-foreground/50">{changeLabel}</span>
              )}
            </div>
          )}
        </div>
        {Icon && (
          <div className={cn('flex h-9 w-9 shrink-0 items-center justify-center rounded-xl', iconBg)}>
            <Icon className={cn('h-4 w-4', iconColor)} strokeWidth={1.5} />
          </div>
        )}
      </div>

      {sparklineData && sparklineData.length > 0 && (
        <div className="mt-3 h-8 overflow-hidden">
          <svg className="h-full w-full" viewBox={`0 0 ${sparklineData.length - 1} 100`} preserveAspectRatio="none">
            <defs>
              <linearGradient id={`sparkline-${title.replace(/\s+/g, '')}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="hsl(262 83% 62%)" stopOpacity="0.3" />
                <stop offset="100%" stopColor="hsl(262 83% 62%)" stopOpacity="0.02" />
              </linearGradient>
            </defs>
            <polygon
              points={`0,100 ${sparklineData.map((v, i) => `${i},${100 - (v / Math.max(...sparklineData)) * 100}`).join(' ')} ${sparklineData.length - 1},100`}
              fill={`url(#sparkline-${title.replace(/\s+/g, '')})`}
            />
            <polyline
              points={sparklineData.map((v, i) => `${i},${100 - (v / Math.max(...sparklineData)) * 100}`).join(' ')}
              fill="none"
              stroke="hsl(262 83% 62%)"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      )}
    </motion.div>
  )
})
