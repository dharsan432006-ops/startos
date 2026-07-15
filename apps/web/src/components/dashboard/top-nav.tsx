'use client'

import { useState, useCallback, useMemo } from 'react'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import * as DropdownMenu from '@radix-ui/react-dropdown-menu'
import { cn } from '@/lib/utils/cn'
import {
  Search, Bell, Sparkles, Command, HelpCircle, LogOut,
  Settings, ChevronDown, Sun, Moon, User,
} from 'lucide-react'

const breadcrumbMap: Record<string, string> = {
  '/dashboard': 'Dashboard',
  '/dashboard/chat': 'AI Chat',
  '/dashboard/analytics': 'Analytics',
  '/dashboard/forecast-iq': 'ForecastIQ',
  '/dashboard/comp-intel': 'CompIntel',
  '/dashboard/pitch-doctor': 'PitchDoctor',
  '/dashboard/investor-finder': 'Investor Finder',
  '/dashboard/market-analyzer': 'Market Analyzer',
  '/dashboard/swot': 'SWOT Generator',
  '/dashboard/gtm': 'GTM Planner',
  '/dashboard/business-model': 'Business Model',
  '/dashboard/financial': 'Financial Projection',
  '/dashboard/valuation': 'Valuation',
  '/dashboard/due-diligence': 'Due Diligence',
  '/dashboard/tasks': 'Tasks',
  '/dashboard/kanban': 'Kanban',
  '/dashboard/calendar': 'Calendar',
  '/dashboard/email': 'Email',
  '/dashboard/settings': 'Settings',
}

const quickActions = [
  { label: 'New Chat', icon: Sparkles, href: '/dashboard/chat', shortcut: 'G C' },
  { label: 'Open Dashboard', icon: User, href: '/dashboard', shortcut: 'G D' },
  { label: 'Create Task', icon: User, href: '/dashboard/tasks', shortcut: 'G T' },
]

export function TopNav() {
  const pathname = usePathname()
  const [searchOpen, setSearchOpen] = useState(false)

  const breadcrumbs = useMemo(() => {
    const parts = pathname.split('/').filter(Boolean)
    return parts.map((_, idx) => {
      const href = '/' + parts.slice(0, idx + 1).join('/')
      return { href, label: breadcrumbMap[href] ?? parts[idx] ?? '' }
    })
  }, [pathname])

  const currentPage = breadcrumbs[breadcrumbs.length - 1]?.label ?? 'Dashboard'

  return (
    <motion.header
      initial={{ y: -10, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="sticky top-0 z-40 flex h-14 shrink-0 items-center gap-3 border-b border-border/30 bg-background/80 backdrop-blur-xl px-4 lg:px-6"
    >
      {/* Page Title */}
      <div className="hidden md:flex items-center gap-2 min-w-0 flex-1">
        {breadcrumbs.length > 1 && (
          <Link href={breadcrumbs[breadcrumbs.length - 2]!.href} className="text-sm text-muted-foreground/40 hover:text-foreground/60 transition-colors">
            {breadcrumbs[breadcrumbs.length - 2]!.label}
          </Link>
        )}
        {breadcrumbs.length > 1 && (
          <span className="text-muted-foreground/20 text-sm">/</span>
        )}
        <h2 className="text-sm font-semibold text-foreground truncate">{currentPage}</h2>
      </div>

      {/* Mobile Title */}
      <div className="flex md:hidden items-center gap-2 min-w-0 flex-1">
        <span className="text-sm font-semibold text-foreground truncate">{currentPage}</span>
      </div>

      {/* Search */}
      <div className="relative">
        <button
          onClick={() => setSearchOpen(true)}
          className="flex h-8 w-56 lg:w-64 items-center gap-2 rounded-xl border border-border/50 bg-accent/20 px-3 text-sm transition-all duration-200 hover:border-border/70 hover:bg-accent/40"
        >
          <Search className="h-3.5 w-3.5 shrink-0 text-muted-foreground/40" strokeWidth={1.5} />
          <span className="flex-1 text-left text-xs text-muted-foreground/40">Search...</span>
          <kbd className="inline-flex items-center gap-0.5 rounded-md border border-border/40 bg-background/50 px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground/40 shadow-sm">
            <Command className="h-2.5 w-2.5" strokeWidth={1.5} />
            K
          </kbd>
        </button>

        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 4 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 4 }}
              className="absolute right-0 top-full mt-2 w-96 overflow-hidden rounded-2xl border border-border/40 bg-card shadow-2xl z-50"
            >
              <div className="flex items-center gap-2 border-b border-border/30 px-4 py-3">
                <Search className="h-4 w-4 shrink-0 text-muted-foreground/40" strokeWidth={1.5} />
                <input
                  autoFocus
                  placeholder="Search pages, tools, and more..."
                  className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground/40"
                  onBlur={() => setSearchOpen(false)}
                  onKeyDown={(e) => { if (e.key === 'Escape') setSearchOpen(false) }}
                />
                <kbd className="rounded-md border border-border/30 bg-background/50 px-1.5 py-0.5 text-[10px] text-muted-foreground/40">ESC</kbd>
              </div>
              <div className="p-2">
                <p className="px-2 py-1.5 text-[10px] font-medium text-muted-foreground/40 uppercase tracking-wider">Quick Actions</p>
                {quickActions.map((action) => (
                  <Link
                    key={action.href}
                    href={action.href}
                    className="flex items-center gap-2 rounded-lg px-2 py-2 text-sm transition-colors hover:bg-accent"
                    onClick={() => setSearchOpen(false)}
                  >
                    <action.icon className="h-3.5 w-3.5 text-muted-foreground/40" strokeWidth={1.5} />
                    <span className="flex-1">{action.label}</span>
                    <kbd className="rounded border border-border/30 bg-background/50 px-1.5 py-0.5 text-[10px] text-muted-foreground/40">{action.shortcut}</kbd>
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-1">
        <DropdownMenu.Root>
          <DropdownMenu.Trigger asChild>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative flex h-8 w-8 items-center justify-center rounded-xl text-muted-foreground/60 hover:text-foreground hover:bg-accent/60 transition-all"
            >
              <Bell className="h-[18px] w-[18px]" strokeWidth={1.5} />
              <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-primary shadow-[0_0_6px_rgba(139,92,246,0.5)]" />
            </motion.button>
          </DropdownMenu.Trigger>
          <DropdownMenu.Portal>
            <DropdownMenu.Content sideOffset={8} align="end" className="z-50">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: -4 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -4 }}
                className="w-80 overflow-hidden rounded-2xl border border-border/40 bg-card shadow-2xl"
              >
                <div className="flex items-center justify-between px-4 py-3 border-b border-border/30">
                  <span className="text-sm font-medium">Notifications</span>
                  <span className="rounded-lg bg-primary/10 px-1.5 py-0.5 text-[10px] font-medium text-primary">3 new</span>
                </div>
                <div className="max-h-72 overflow-y-auto p-2">
                  {[
                    { title: 'Revenue milestone', desc: 'Monthly revenue crossed $128K', time: '2m ago', color: 'bg-success' },
                    { title: 'Competitor alert', desc: 'DataBot AI raised $120M Series C', time: '1h ago', color: 'bg-warning' },
                    { title: 'Investor match', desc: 'Sequoia Capital 92% match', time: '3h ago', color: 'bg-primary' },
                  ].map((notif, idx) => (
                    <div key={idx} className="flex items-start gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-accent/60 cursor-pointer">
                      <div className={cn('mt-1.5 h-2 w-2 shrink-0 rounded-full', notif.color)} />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-foreground truncate">{notif.title}</p>
                        <p className="text-xs text-muted-foreground/60 truncate">{notif.desc}</p>
                      </div>
                      <span className="shrink-0 text-[10px] text-muted-foreground/40">{notif.time}</span>
                    </div>
                  ))}
                </div>
                <div className="border-t border-border/30 px-4 py-2.5 text-center">
                  <button className="text-xs font-medium text-primary hover:text-primary/80 transition-colors">View all notifications</button>
                </div>
              </motion.div>
            </DropdownMenu.Content>
          </DropdownMenu.Portal>
        </DropdownMenu.Root>

        {/* Avatar Dropdown */}
        <DropdownMenu.Root>
          <DropdownMenu.Trigger asChild>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-primary/20 to-primary/5 text-[11px] font-semibold text-primary ring-2 ring-background"
            >
              AT
            </motion.button>
          </DropdownMenu.Trigger>
          <DropdownMenu.Portal>
            <DropdownMenu.Content sideOffset={8} align="end" className="z-50">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: -4 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -4 }}
                className="w-56 overflow-hidden rounded-2xl border border-border/40 bg-card shadow-2xl"
              >
                <div className="flex items-center gap-3 px-4 py-3 border-b border-border/30">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-primary/20 to-primary/5 text-xs font-semibold text-primary">
                    AT
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">Alex Turner</p>
                    <p className="text-xs text-muted-foreground/60 truncate">alex@startos.ai</p>
                  </div>
                </div>
                <div className="p-1.5 space-y-0.5">
                  {[
                    { label: 'Settings', icon: Settings, href: '/dashboard/settings' },
                    { label: 'Help & Support', icon: HelpCircle, href: '/dashboard/settings' },
                  ].map((item) => (
                    <DropdownMenu.Item key={item.label} asChild>
                      <Link href={item.href} className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors hover:bg-accent">
                        <item.icon className="h-4 w-4 text-muted-foreground/50" strokeWidth={1.5} />
                        {item.label}
                      </Link>
                    </DropdownMenu.Item>
                  ))}
                </div>
                <div className="border-t border-border/30 p-1.5">
                  <DropdownMenu.Item asChild>
                    <button className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-destructive transition-colors hover:bg-destructive/10">
                      <LogOut className="h-4 w-4" strokeWidth={1.5} />
                      Sign out
                    </button>
                  </DropdownMenu.Item>
                </div>
              </motion.div>
            </DropdownMenu.Content>
          </DropdownMenu.Portal>
        </DropdownMenu.Root>
      </div>
    </motion.header>
  )
}
