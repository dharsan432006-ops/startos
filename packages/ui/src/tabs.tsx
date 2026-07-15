'use client'

import { createContext, useCallback, useContext, useId, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { cn } from './utils'

type TabsVariant = 'underline' | 'pill' | 'solid'
type TabsSize = 'sm' | 'md' | 'lg'

const variantsList: TabsVariant[] = ['underline', 'pill', 'solid']

interface TabsContextValue {
  activeValue: string
  setActiveValue: (value: string) => void
  variant: TabsVariant
  size: TabsSize
  baseId: string
}

const TabsContext = createContext<TabsContextValue>({
  activeValue: '',
  setActiveValue: () => {},
  variant: 'underline',
  size: 'md',
  baseId: '',
})

interface TabsProps {
  defaultValue: string
  value?: string
  onValueChange?: (value: string) => void
  variant?: TabsVariant
  size?: TabsSize
  className?: string
  children: React.ReactNode
}

export function Tabs({
  defaultValue,
  value: controlledValue,
  onValueChange,
  variant = 'underline',
  size = 'md',
  className,
  children,
}: TabsProps) {
  const [internalValue, setInternalValue] = useState(defaultValue)
  const activeValue = controlledValue ?? internalValue
  const baseId = useId()

  const setActiveValue = useCallback(
    (val: string) => {
      if (!controlledValue) setInternalValue(val)
      onValueChange?.(val)
    },
    [controlledValue, onValueChange],
  )

  return (
    <TabsContext.Provider value={{ activeValue, setActiveValue, variant, size, baseId }}>
      <div className={cn('flex flex-col', className)}>
        {children}
      </div>
    </TabsContext.Provider>
  )
}

const tabListSizeStyles: Record<TabsSize, string> = {
  sm: 'gap-0.5 p-0.5',
  md: 'gap-1 p-1',
  lg: 'gap-1 p-1',
}

const tabTriggerSizeStyles: Record<TabsSize, string> = {
  sm: 'h-8 px-3 text-xs',
  md: 'h-9 px-4 text-sm',
  lg: 'h-11 px-5 text-base',
}

export function TabList({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  const { variant, size } = useContext(TabsContext)
  const listRef = useRef<HTMLDivElement>(null)
  const [indicatorStyle, setIndicatorStyle] = useState({ left: 0, width: 0 })

  return (
    <div
      ref={listRef}
      role="tablist"
      className={cn(
        'relative flex',
        variant === 'underline' && 'border-b border-border/50',
        variant === 'pill' && 'gap-1',
        variant === 'solid' && 'rounded-xl bg-muted p-0.5',
        tabListSizeStyles[size],
        className,
      )}
      {...props}
    >
      {children}
    </div>
  )
}

interface TabTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  value: string
  disabled?: boolean
}

export function TabTrigger({ value, disabled, className, children, ...props }: TabTriggerProps) {
  const { activeValue, setActiveValue, variant, size, baseId } = useContext(TabsContext)
  const ref = useRef<HTMLButtonElement>(null)
  const isActive = activeValue === value

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      const parent = ref.current?.closest('[role="tablist"]')
      if (!parent) return
      const triggers = Array.from(parent.querySelectorAll<HTMLButtonElement>('[role="tab"]:not([disabled])'))
      if (triggers.length === 0) return
      const currentIdx = triggers.indexOf(ref.current!)
      let nextIdx: number | null = null
      if (e.key === 'ArrowRight') {
        nextIdx = (currentIdx + 1) % triggers.length
      } else if (e.key === 'ArrowLeft') {
        nextIdx = (currentIdx - 1 + triggers.length) % triggers.length
      }
      if (nextIdx !== null) {
        e.preventDefault()
        const target = triggers[nextIdx]
        if (target) {
          target.click()
          target.focus()
        }
      }
    },
    [],
  )

  return (
    <button
      ref={ref}
      role="tab"
      id={`${baseId}-tab-${value}`}
      aria-selected={isActive}
      aria-controls={`${baseId}-panel-${value}`}
      tabIndex={isActive ? 0 : -1}
      disabled={disabled}
      onClick={() => setActiveValue(value)}
      onKeyDown={handleKeyDown}
      className={cn(
        'relative z-10 inline-flex items-center justify-center whitespace-nowrap font-medium transition-colors',
        tabTriggerSizeStyles[size],
        variant === 'underline' && 'rounded-t-lg border-b-2 border-transparent text-muted-foreground hover:text-foreground',
        variant === 'pill' && 'rounded-lg text-muted-foreground hover:text-foreground',
        variant === 'solid' && 'rounded-lg text-muted-foreground hover:text-foreground',
        isActive && variant === 'underline' && 'border-primary text-foreground',
        isActive && variant === 'solid' && 'bg-card text-foreground shadow-sm',
        isActive && variant === 'pill' && 'bg-primary text-primary-foreground shadow-sm',
        disabled && 'pointer-events-none opacity-50',
        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
}

export function TabContent({ value, className, children, ...props }: React.HTMLAttributes<HTMLDivElement> & { value: string }) {
  const { activeValue, baseId } = useContext(TabsContext)
  if (activeValue !== value) return null
  return (
    <div
      role="tabpanel"
      id={`${baseId}-panel-${value}`}
      aria-labelledby={`${baseId}-tab-${value}`}
      className={cn('mt-2 outline-none', className)}
      {...props}
    >
      {children}
    </div>
  )
}
