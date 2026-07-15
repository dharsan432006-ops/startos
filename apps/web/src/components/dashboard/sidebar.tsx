'use client'

import { useState, useCallback, useEffect } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import * as Tooltip from '@radix-ui/react-tooltip'
import { cn } from '@/lib/utils/cn'
import { useTheme } from '@/providers/theme-provider'
import {
  LayoutDashboard, MessageSquare, TrendingUp, Search, Users, FileText, BarChart3,
  Settings, ChevronLeft, ChevronRight, Target, Lightbulb, PieChart, Mail, Calendar,
  CheckSquare, Kanban, Globe, LineChart, BookOpen, DollarSign, Sparkles,
  ChevronDown, LogOut, Bell, HelpCircle, CreditCard, Activity,
} from 'lucide-react'

interface NavItemData {
  label: string
  icon: typeof LayoutDashboard
  href: string
  badge?: string
  isNew?: boolean
}

interface NavSection {
  label: string
  icon?: typeof Sparkles
  items: NavItemData[]
}

const navSections: NavSection[] = [
  {
    label: 'Overview',
    items: [
      { label: 'Dashboard', icon: LayoutDashboard, href: '/dashboard' },
      { label: 'Startup Profile', icon: Users, href: '/dashboard/startup-profile', isNew: true },
      { label: 'AI Chat', icon: MessageSquare, href: '/dashboard/chat' },
      { label: 'Analytics', icon: BarChart3, href: '/dashboard/analytics' },
    ],
  },
  {
    label: 'AI Modules',
    icon: Sparkles,
    items: [
      { label: 'ForecastIQ', icon: TrendingUp, href: '/dashboard/forecast-iq', badge: 'AI' },
      { label: 'CompIntel', icon: Search, href: '/dashboard/comp-intel', badge: 'AI' },
      { label: 'PitchDoctor', icon: FileText, href: '/dashboard/pitch-doctor', badge: 'AI' },
      { label: 'Investor Finder', icon: Users, href: '/dashboard/investor-finder', badge: 'AI' },
      { label: 'Market Analyzer', icon: Globe, href: '/dashboard/market-analyzer', badge: 'AI' },
      { label: 'SWOT Generator', icon: Target, href: '/dashboard/swot', badge: 'AI' },
      { label: 'GTM Planner', icon: Lightbulb, href: '/dashboard/gtm', badge: 'AI' },
      { label: 'Business Model', icon: PieChart, href: '/dashboard/business-model', badge: 'AI' },
      { label: 'Financial Projection', icon: LineChart, href: '/dashboard/financial', badge: 'AI' },
      { label: 'Valuation', icon: DollarSign, href: '/dashboard/valuation', badge: 'AI' },
      { label: 'Due Diligence', icon: BookOpen, href: '/dashboard/due-diligence', badge: 'AI' },
    ],
  },
  {
    label: 'Productivity',
    items: [
      { label: 'Tasks', icon: CheckSquare, href: '/dashboard/tasks' },
      { label: 'Kanban', icon: Kanban, href: '/dashboard/kanban' },
      { label: 'Calendar', icon: Calendar, href: '/dashboard/calendar' },
      { label: 'Email', icon: Mail, href: '/dashboard/email' },
    ],
  },
]

function useScrollSpy() {
  const [visible, setVisible] = useState(true)
  const [lastY, setLastY] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY
      setVisible(currentY < lastY || currentY < 20)
      setLastY(currentY)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [lastY])

  return visible
}

function NavItem({ item, collapsed, depth = 0 }: { item: NavItemData; collapsed: boolean; depth?: number }) {
  const pathname = usePathname()
  const isActive = pathname === item.href
  const Icon = item.icon

  const linkContent = (
    <Link
      href={item.href}
      className={cn(
        'group relative flex items-center gap-2.5 rounded-xl text-sm font-medium transition-all duration-200',
        collapsed ? 'justify-center px-0 py-2.5' : 'px-3 py-2',
        isActive
          ? 'text-primary bg-primary/8 shadow-sm'
          : 'text-muted-foreground/60 hover:text-foreground hover:bg-accent/40',
      )}
    >
      {isActive && !collapsed && (
        <motion.div
          layoutId="activeIndicator"
          className="absolute left-0 top-1/2 h-5 w-0.5 -translate-y-1/2 rounded-full bg-gradient-to-b from-primary via-primary/80 to-primary/40"
        />
      )}
      <Icon className="h-[18px] w-[18px] shrink-0" strokeWidth={1.5} />
      {!collapsed && (
        <span className="flex-1 truncate">{item.label}</span>
      )}
      {!collapsed && item.badge && (
        <span className={cn(
          'rounded-md px-1.5 py-0.5 text-[10px] font-medium leading-none',
          item.badge === 'new'
            ? 'bg-success/10 text-success'
            : 'bg-primary/10 text-primary',
        )}>
          {item.badge}
        </span>
      )}
      {!collapsed && item.isNew && (
        <span className="h-1.5 w-1.5 rounded-full bg-success" />
      )}
    </Link>
  )

  if (collapsed) {
    return (
      <Tooltip.Provider delayDuration={200}>
        <Tooltip.Root>
          <Tooltip.Trigger asChild>{linkContent}</Tooltip.Trigger>
          <Tooltip.Portal>
            <Tooltip.Content
              side="right"
              sideOffset={12}
              className="z-50 animate-scale-in rounded-xl border border-sidebar-border/50 bg-sidebar px-3 py-2 text-sm shadow-xl"
            >
              <div className="flex items-center gap-2">
                <span className="text-sidebar-foreground">{item.label}</span>
                {item.badge && (
                  <span className={cn(
                    'rounded-md px-1.5 py-0.5 text-[10px] font-medium',
                    item.badge === 'new' ? 'bg-success/10 text-success' : 'bg-primary/10 text-primary',
                  )}>
                    {item.badge}
                  </span>
                )}
              </div>
              <Tooltip.Arrow className="fill-sidebar" />
            </Tooltip.Content>
          </Tooltip.Portal>
        </Tooltip.Root>
      </Tooltip.Provider>
    )
  }

  return linkContent
}

function NavGroup({ section, collapsed }: { section: NavSection; collapsed: boolean }) {
  const [isOpen, setIsOpen] = useState(true)

  if (collapsed) {
    return (
      <div className="space-y-0.5">
        {section.items.map((item) => (
          <NavItem key={item.href} item={item} collapsed={collapsed} />
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-0.5">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center gap-1.5 px-3 py-1 text-xs font-medium tracking-wider text-muted-foreground/40 hover:text-muted-foreground/60 transition-colors"
      >
        {section.icon && (
          <section.icon className="h-3 w-3" strokeWidth={1.5} />
        )}
        <span className="flex-1 text-left uppercase tracking-[0.08em]">{section.label}</span>
        <motion.div
          animate={{ rotate: isOpen ? 0 : -90 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronDown className="h-3 w-3" strokeWidth={1.5} />
        </motion.div>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            {section.items.map((item) => (
              <NavItem key={item.href} item={item} collapsed={collapsed} />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false)
  const { theme, toggleTheme } = useTheme()

  return (
    <motion.aside
      animate={{ width: collapsed ? 68 : 248 }}
      transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
      className="relative z-30 flex flex-col border-r border-sidebar-border/60 bg-sidebar shrink-0"
    >
      {/* Workspace Header */}
      <div
        className={cn(
          'flex h-14 shrink-0 items-center border-b border-sidebar-border/40',
          collapsed ? 'justify-center px-0' : 'gap-2.5 px-4',
        )}
      >
        <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-purple-600 shadow-lg shadow-primary/25">
          <Sparkles className="h-4 w-4 text-white" />
        </div>
        {!collapsed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-1 items-center gap-1 cursor-pointer"
          >
            <span className="text-sm font-semibold text-sidebar-foreground">StartOS</span>
            <ChevronDown className="h-3.5 w-3.5 text-sidebar-foreground/30" strokeWidth={1.5} />
          </motion.div>
        )}
      </div>

      {/* Scrollable Nav */}
      <div className="flex-1 overflow-y-auto p-2 space-y-4 scrollbar-none">
        {navSections.map((section) => (
          <NavGroup key={section.label} section={section} collapsed={collapsed} />
        ))}
      </div>

      {/* Bottom Section */}
      <div className="shrink-0 border-t border-sidebar-border/40 py-2 px-2 space-y-0.5">
        {!collapsed && (
          <NavItem
            item={{ label: 'Settings', icon: Settings, href: '/dashboard/settings' }}
            collapsed={collapsed}
          />
        )}
        <div className={cn('flex items-center gap-1', collapsed && 'flex-col')}>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={toggleTheme}
            className="flex h-8 w-8 items-center justify-center rounded-xl text-nav-icon hover:text-sidebar-foreground hover:bg-sidebar-accent transition-all"
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? (
              <Sun className="h-[18px] w-[18px]" strokeWidth={1.5} />
            ) : (
              <Moon className="h-[18px] w-[18px]" strokeWidth={1.5} />
            )}
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex h-8 w-8 items-center justify-center rounded-xl text-nav-icon hover:text-sidebar-foreground hover:bg-sidebar-accent transition-all"
          >
            <Bell className="h-[18px] w-[18px]" strokeWidth={1.5} />
          </motion.button>
        </div>

        {!collapsed && (
          <div className="flex items-center gap-2 rounded-xl px-2 py-1.5 mt-1 hover:bg-sidebar-accent transition-colors cursor-pointer">
            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary/20 to-primary/5 text-[10px] font-semibold text-primary ring-2 ring-sidebar">
              AT
            </div>
            <div className="flex-1 min-w-0">
              <p className="truncate text-xs font-medium text-sidebar-foreground">Alex Turner</p>
              <p className="truncate text-[10px] text-sidebar-foreground/40">Free Plan</p>
            </div>
            <LogOut className="h-3.5 w-3.5 shrink-0 text-nav-icon hover:text-sidebar-foreground transition-colors" strokeWidth={1.5} />
          </div>
        )}
      </div>

      {/* Collapse Toggle */}
      <motion.button
        whileTap={{ scale: 0.95 }}
        onClick={() => setCollapsed(!collapsed)}
        className="flex h-7 shrink-0 items-center justify-center border-t border-sidebar-border/40 text-nav-icon hover:text-sidebar-foreground hover:bg-sidebar-accent transition-all"
      >
        {collapsed ? (
          <ChevronRight className="h-3.5 w-3.5" strokeWidth={1.5} />
        ) : (
          <ChevronLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
        )}
      </motion.button>
    </motion.aside>
  )
}

function Moon({ className, strokeWidth }: { className?: string; strokeWidth?: number }) {
  return (
    <svg className={className} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth ?? 1.5} strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
    </svg>
  )
}

function Sun({ className, strokeWidth }: { className?: string; strokeWidth?: number }) {
  return (
    <svg className={className} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth ?? 1.5} strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2" /><path d="M12 20v2" /><path d="m4.93 4.93 1.41 1.41" /><path d="m17.66 17.66 1.41 1.41" /><path d="M2 12h2" /><path d="M20 12h2" /><path d="m6.34 17.66-1.41 1.41" /><path d="m19.07 4.93-1.41 1.41" />
    </svg>
  )
}
