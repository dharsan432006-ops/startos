import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from './utils'

const badgeVariants = cva(
  'inline-flex items-center gap-1 font-medium transition-all',
  {
    variants: {
      variant: {
        primary: 'bg-primary/10 text-primary border border-primary/15',
        secondary: 'bg-secondary text-secondary-foreground border border-border/40',
        success: 'bg-success/10 text-success border border-success/15',
        warning: 'bg-warning/10 text-warning border border-warning/15',
        destructive: 'bg-destructive/10 text-destructive border border-destructive/15',
        outline: 'border border-border text-muted-foreground',
        ghost: 'bg-transparent text-muted-foreground',
        gradient: 'bg-gradient-to-r from-primary/15 via-purple-500/15 to-blue-500/15 text-primary border border-primary/10',
      },
      size: {
        sm: 'rounded-md px-1.5 py-0.5 text-[10px]',
        md: 'rounded-lg px-2 py-0.5 text-[11px]',
        lg: 'rounded-xl px-2.5 py-1 text-xs',
      },
      dot: {
        true: 'pl-1.5',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  },
)

interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {
  children: React.ReactNode
}

export function Badge({ className, variant, size, dot, children, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant, size, dot }), className)} {...props}>
      {dot && (
        <span className="h-1.5 w-1.5 rounded-full bg-current" />
      )}
      {children}
    </span>
  )
}

export { badgeVariants }
