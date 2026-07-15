'use client'

import {
  createContext,
  useCallback,
  useContext,
  useState,
} from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { AlertCircle, CheckCircle2, Info, X, AlertTriangle } from 'lucide-react'
import { cn } from './utils'

type ToastVariant = 'default' | 'success' | 'error' | 'warning'

interface Toast {
  id: string
  message: string
  variant: ToastVariant
}

const variantStyles: Record<ToastVariant, string> = {
  default: 'border-border/50 bg-card',
  success: 'border-success/30 bg-success/10',
  error: 'border-destructive/30 bg-destructive/10',
  warning: 'border-warning/30 bg-warning/10',
}

const variantIcons: Record<ToastVariant, React.ElementType> = {
  default: Info,
  success: CheckCircle2,
  error: AlertCircle,
  warning: AlertTriangle,
}

const variantIconColors: Record<ToastVariant, string> = {
  default: 'text-foreground',
  success: 'text-success',
  error: 'text-destructive',
  warning: 'text-warning',
}

interface ToastContextValue {
  addToast: (message: string, variant?: ToastVariant) => void
}

const ToastContext = createContext<ToastContextValue>({ addToast: () => {} })

let toastId = 0
let globalAddToast: ((message: string, variant?: ToastVariant) => void) | null = null

export function toast(message: string, variant?: ToastVariant) {
  if (globalAddToast) {
    globalAddToast(message, variant)
  }
}

export function Toaster({ className }: { className?: string }) {
  const [toasts, setToasts] = useState<Toast[]>([])

  const addToast = useCallback((message: string, variant: ToastVariant = 'default') => {
    const id = String(++toastId)
    setToasts((prev) => [...prev, { id, message, variant }])
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id))
    }, 5000)
  }, [])

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  globalAddToast = addToast

  return (
    <ToastContext.Provider value={{ addToast }}>
      <div
        className={cn(
          'fixed right-4 top-4 z-[100] flex w-80 flex-col gap-2',
          className,
        )}
      >
        <AnimatePresence mode="popLayout">
          {toasts.map((t) => {
            const Icon = variantIcons[t.variant]
            return (
              <motion.div
                key={t.id}
                layout
                initial={{ opacity: 0, x: 80, scale: 0.95 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 80, scale: 0.95 }}
                transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                className={cn(
                  'flex items-start gap-3 rounded-xl border p-4 shadow-lg backdrop-blur-md',
                  variantStyles[t.variant],
                )}
              >
                <Icon className={cn('mt-0.5 h-4 w-4 shrink-0', variantIconColors[t.variant])} />
                <p className="flex-1 text-sm leading-relaxed">{t.message}</p>
                <button
                  type="button"
                  onClick={() => removeToast(t.id)}
                  className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                  aria-label="Dismiss"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  )
}

export function useToast() {
  return useContext(ToastContext)
}
