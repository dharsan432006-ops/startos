import { cn } from './utils'

function Progress({ className, value, variant = 'primary', size = 'md', showLabel, ...props }: {
  className?: string
  value: number
  variant?: 'primary' | 'success' | 'warning' | 'destructive' | 'gradient'
  size?: 'sm' | 'md' | 'lg'
  showLabel?: boolean
}) {
  const variantStyles = {
    primary: 'bg-primary',
    success: 'bg-success',
    warning: 'bg-warning',
    destructive: 'bg-destructive',
    gradient: 'bg-gradient-to-r from-primary via-purple-500 to-blue-500',
  }

  const sizeStyles = {
    sm: 'h-1.5 rounded-full',
    md: 'h-2 rounded-full',
    lg: 'h-2.5 rounded-full',
  }

  return (
    <div className="space-y-1.5">
      <div className={cn('w-full bg-muted overflow-hidden', sizeStyles[size])}>
        <div
          className={cn('transition-all duration-500 ease-out', sizeStyles[size], variantStyles[variant])}
          style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
        />
      </div>
      {showLabel && (
        <p className="text-[11px] text-muted-foreground/70">{Math.round(value)}%</p>
      )}
    </div>
  )
}

export { Progress as ProgressBar }
