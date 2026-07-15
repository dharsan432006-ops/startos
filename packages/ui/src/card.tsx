import { cn } from './utils'

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  glass?: boolean
  hover?: boolean
  glow?: boolean
  gradient?: boolean
  shadow?: 'sm' | 'md' | 'lg' | 'none'
  compact?: boolean
}

export function Card({ className, glass, hover, glow, gradient, shadow = 'sm', compact = false, ...props }: CardProps) {
  return (
    <div
      className={cn(
        'rounded-2xl border border-border/50 bg-card transition-all duration-300',
        shadow === 'none' && 'shadow-none',
        shadow === 'sm' && 'card-shadow',
        shadow === 'md' && 'card-shadow-md',
        shadow === 'lg' && 'card-shadow-lg',
        glass && 'glass',
        hover && 'card-hover cursor-pointer',
        glow && 'glow-sm',
        gradient && 'gradient-border-card',
        compact ? 'p-4' : 'p-5 lg:p-6',
        className,
      )}
      {...props}
    />
  )
}

export function CardHeader({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('flex flex-col gap-1 mb-4', className)} {...props} />
}

export function CardTitle({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={cn('text-sm font-semibold leading-none tracking-tight text-foreground', className)}
      {...props}
    />
  )
}

export function CardDescription({ className, ...props }: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={cn('text-xs leading-relaxed text-muted-foreground/70', className)}
      {...props}
    />
  )
}

export function CardContent({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('', className)} {...props} />
}

export function CardFooter({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn('mt-4 flex items-center pt-4 border-t border-border/40', className)}
      {...props}
    />
  )
}
