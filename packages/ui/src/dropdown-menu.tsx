'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
  forwardRef,
  Children,
  isValidElement,
  cloneElement,
} from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { cn } from './utils'

interface DropdownMenuContextValue {
  open: boolean
  setOpen: (open: boolean) => void
  triggerRef: React.RefObject<HTMLButtonElement | null>
  contentId: string
  registerItem: (el: HTMLElement | null) => void
  items: React.MutableRefObject<HTMLElement[]>
}

const DropdownMenuContext = createContext<DropdownMenuContextValue>({
  open: false,
  setOpen: () => {},
  triggerRef: { current: null },
  contentId: '',
  registerItem: () => {},
  items: { current: [] },
})

interface DropdownMenuProps {
  open?: boolean
  onOpenChange?: (open: boolean) => void
  children: React.ReactNode
}

export function DropdownMenu({ open: controlledOpen, onOpenChange, children }: DropdownMenuProps) {
  const [internalOpen, setInternalOpen] = useState(false)
  const triggerRef = useRef<HTMLButtonElement | null>(null)
  const contentId = useId()
  const items = useRef<HTMLElement[]>([])

  const open = controlledOpen ?? internalOpen
  const setOpen = useCallback(
    (val: boolean) => {
      if (controlledOpen === undefined) setInternalOpen(val)
      onOpenChange?.(val)
    },
    [controlledOpen, onOpenChange],
  )

  const registerItem = useCallback((el: HTMLElement | null) => {
    if (el && !items.current.includes(el)) {
      items.current.push(el)
    }
  }, [])

  return (
    <DropdownMenuContext.Provider value={{ open, setOpen, triggerRef, contentId, registerItem, items }}>
      <div className="relative inline-block">{children}</div>
    </DropdownMenuContext.Provider>
  )
}

interface DropdownMenuTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean
}

export function DropdownMenuTrigger({ className, asChild, children, ...props }: DropdownMenuTriggerProps) {
  const { open, setOpen, triggerRef } = useContext(DropdownMenuContext)

  if (asChild) {
    return (
      <button
        ref={triggerRef}
        type="button"
        className={cn('inline-flex', className)}
        onClick={(e) => {
          e.stopPropagation()
          setOpen(!open)
        }}
        aria-haspopup="menu"
        aria-expanded={open}
        {...props}
      >
        {children}
      </button>
    )
  }

  return (
    <button
      ref={triggerRef}
      type="button"
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition-colors hover:bg-accent',
        className,
      )}
      onClick={(e) => {
        e.stopPropagation()
        setOpen(!open)
      }}
      aria-haspopup="menu"
      aria-expanded={open}
      {...props}
    >
      {children}
    </button>
  )
}

interface DropdownMenuContentProps extends React.HTMLAttributes<HTMLDivElement> {
  align?: 'start' | 'end'
  sideOffset?: number
}

export function DropdownMenuContent({
  className,
  align = 'start',
  sideOffset = 4,
  children,
  ..._props
}: DropdownMenuContentProps) {
  const { open, setOpen, triggerRef, contentId, items } = useContext(DropdownMenuContext)
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return

    const handleClickOutside = (e: MouseEvent) => {
      if (
        contentRef.current &&
        !contentRef.current.contains(e.target as Node) &&
        triggerRef.current &&
        !triggerRef.current.contains(e.target as Node)
      ) {
        setOpen(false)
      }
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        triggerRef.current?.focus()
        return
      }
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault()
        const focusable = items.current.filter((el) => !(el as HTMLButtonElement).disabled)
        if (focusable.length === 0) return
        const currentIdx = focusable.indexOf(document.activeElement as HTMLElement)
        let nextIdx: number
        if (e.key === 'ArrowDown') {
          nextIdx = (currentIdx + 1) % focusable.length
        } else {
          nextIdx = (currentIdx - 1 + focusable.length) % focusable.length
        }
        focusable[nextIdx]?.focus()
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [open, setOpen, triggerRef, items])

  const alignClass = align === 'end' ? 'right-0' : 'left-0'

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={contentRef}
          id={contentId}
          role="menu"
          className={cn(
            'absolute z-50 min-w-[14rem] overflow-hidden rounded-xl border border-border/50 bg-card p-1 shadow-xl backdrop-blur-xl',
            alignClass,
            className,
          )}
          initial={{ opacity: 0, scale: 0.95, y: -4 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -4 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          style={{ top: `calc(100% + ${sideOffset}px)` }}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  )
}

interface DropdownMenuLabelProps extends React.HTMLAttributes<HTMLDivElement> {}

export function DropdownMenuLabel({ className, ...props }: DropdownMenuLabelProps) {
  return (
    <div
      className={cn('px-2 py-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground', className)}
      {...props}
    />
  )
}

interface DropdownMenuItemProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  inset?: boolean
  icon?: React.ElementType
  shortcut?: string
}

export const DropdownMenuItem = forwardRef<HTMLButtonElement, DropdownMenuItemProps>(
  ({ className, inset, icon: Icon, shortcut, disabled, children, ...props }, ref) => {
    const { setOpen, triggerRef, registerItem } = useContext(DropdownMenuContext)
    const itemRef = useRef<HTMLButtonElement | null>(null)

    const combinedRef = useCallback(
      (el: HTMLButtonElement | null) => {
        itemRef.current = el
        registerItem(el)
        if (typeof ref === 'function') ref(el)
        else if (ref) ref.current = el
      },
      [ref, registerItem],
    )

    return (
      <button
        ref={combinedRef}
        role="menuitem"
        disabled={disabled}
        className={cn(
          'relative flex w-full cursor-default select-none items-center gap-2 rounded-lg px-2 py-1.5 text-sm outline-none transition-colors',
          'hover:bg-accent hover:text-accent-foreground focus-visible:bg-accent focus-visible:text-accent-foreground',
          disabled && 'pointer-events-none opacity-50',
          inset && 'pl-8',
          className,
        )}
        onClick={(e) => {
          if (!disabled) {
            props.onClick?.(e as any)
            setOpen(false)
            triggerRef.current?.focus()
          }
        }}
        onMouseDown={(e) => {
          e.preventDefault()
        }}
        {...props}
      >
        {Icon && <Icon className="h-4 w-4 text-muted-foreground" />}
        <span className="flex-1 text-left">{children}</span>
        {shortcut && <kbd>{shortcut}</kbd>}
      </button>
    )
  },
)

DropdownMenuItem.displayName = 'DropdownMenuItem'

interface DropdownMenuSeparatorProps extends React.HTMLAttributes<HTMLDivElement> {}

export function DropdownMenuSeparator({ className, ...props }: DropdownMenuSeparatorProps) {
  return (
    <div
      className={cn('my-1 h-px bg-border/50', className)}
      role="separator"
      aria-orientation="horizontal"
      {...props}
    />
  )
}
