'use client'

import { useState, createContext, useContext } from 'react'
import { cn } from './utils'

interface TooltipContextValue {
    open: boolean
    setOpen: (open: boolean) => void
}

const TooltipContext = createContext<TooltipContextValue>({
    open: false,
    setOpen: () => { },
})

export function TooltipProvider({ children }: { children: React.ReactNode }) {
    return <>{children}</>
}

export function Tooltip({ children }: { children: React.ReactNode }) {
    const [open, setOpen] = useState(false)
    return (
        <TooltipContext.Provider value={{ open, setOpen }}>
            <div className="relative inline-flex">{children}</div>
        </TooltipContext.Provider>
    )
}

export function TooltipTrigger({
    children,
    asChild,
    ...props
}: {
    children: React.ReactNode
    asChild?: boolean
} & React.HTMLAttributes<HTMLDivElement>) {
    const { setOpen } = useContext(TooltipContext)
    return (
        <div
            onMouseEnter={() => setOpen(true)}
            onMouseLeave={() => setOpen(false)}
            onFocus={() => setOpen(true)}
            onBlur={() => setOpen(false)}
            {...props}
        >
            {children}
        </div>
    )
}

export function TooltipContent({
    children,
    className,
    side = 'top',
    ...props
}: {
    children: React.ReactNode
    side?: 'top' | 'bottom' | 'left' | 'right'
} & React.HTMLAttributes<HTMLDivElement>) {
    const { open } = useContext(TooltipContext)
    if (!open) return null

    const sideClasses = {
        top: 'bottom-full left-1/2 -translate-x-1/2 mb-2',
        bottom: 'top-full left-1/2 -translate-x-1/2 mt-2',
        left: 'right-full top-1/2 -translate-y-1/2 mr-2',
        right: 'left-full top-1/2 -translate-y-1/2 ml-2',
    }

    return (
        <div
            className={cn(
                'absolute z-50 animate-scale-in whitespace-nowrap rounded-lg bg-foreground px-3 py-1.5 text-xs font-medium text-background shadow-lg',
                sideClasses[side],
                className,
            )}
            {...props}
        >
            {children}
        </div>
    )
}
