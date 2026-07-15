'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { Sparkles, LayoutDashboard, MessageSquare, FileText, Users, BarChart3, Settings, Search, Command, ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils/cn'

const allCommands = [
  { category: 'Navigation', items: [
    { label: 'Go to Dashboard', icon: LayoutDashboard, href: '/dashboard', shortcut: 'G D' },
    { label: 'Open AI Chat', icon: MessageSquare, href: '/dashboard/chat', shortcut: 'G C' },
    { label: 'View Analytics', icon: BarChart3, href: '/dashboard/analytics', shortcut: 'G A' },
  ]},
  { category: 'AI Tools', items: [
    { label: 'ForecastIQ', icon: Sparkles, href: '/dashboard/forecast-iq', shortcut: 'G F' },
    { label: 'PitchDoctor', icon: FileText, href: '/dashboard/pitch-doctor', shortcut: 'G P' },
    { label: 'Investor Finder', icon: Users, href: '/dashboard/investor-finder', shortcut: 'G I' },
    { label: 'Settings', icon: Settings, href: '/dashboard/settings', shortcut: 'G S' },
  ]},
]

export function CommandPalette() {
  const router = useRouter()
  const [isOpen, setIsOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [selectedIndex, setSelectedIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const listRef = useRef<HTMLDivElement>(null)

  const filtered = allCommands
    .map(section => ({
      ...section,
      items: section.items.filter(item =>
        item.label.toLowerCase().includes(query.toLowerCase()) ||
        item.href.toLowerCase().includes(query.toLowerCase())
      ),
    }))
    .filter(section => section.items.length > 0)

  const flatItems = filtered.flatMap(s => s.items)

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setIsOpen(true)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  useEffect(() => {
    if (isOpen) setTimeout(() => inputRef.current?.focus(), 50)
  }, [isOpen])

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'Escape') { setIsOpen(false); return }
    if (e.key === 'ArrowDown') { e.preventDefault(); setSelectedIndex(i => Math.min(i + 1, flatItems.length - 1)) }
    if (e.key === 'ArrowUp') { e.preventDefault(); setSelectedIndex(i => Math.max(i - 1, 0)) }
    if (e.key === 'Enter' && flatItems[selectedIndex]) {
      router.push(flatItems[selectedIndex]!.href)
      setIsOpen(false)
    }
  }, [flatItems, selectedIndex, router])

  const handleSelect = (href: string) => { router.push(href); setIsOpen(false) }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh] bg-black/40 backdrop-blur-sm"
          onClick={() => setIsOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-border/40 bg-card shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-border/30 px-4 py-3">
              <Search className="h-4 w-4 shrink-0 text-muted-foreground/40" strokeWidth={1.5} />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => { setQuery(e.target.value); setSelectedIndex(0) }}
                onKeyDown={handleKeyDown}
                placeholder="Search commands..."
                className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground/40"
              />
              <kbd className="rounded-md border border-border/30 bg-background/50 px-1.5 py-0.5 text-[10px] text-muted-foreground/40">ESC</kbd>
            </div>

            <div ref={listRef} className="max-h-80 overflow-y-auto p-2">
              {filtered.length > 0 ? (
                filtered.map((section) => (
                  <div key={section.category}>
                    <p className="px-2 py-1.5 text-[10px] font-medium text-muted-foreground/40 uppercase tracking-wider">
                      {section.category}
                    </p>
                    {section.items.map((item, idx) => {
                      const globalIdx = flatItems.indexOf(item)
                      const Icon = item.icon
                      return (
                        <button
                          key={item.href}
                          onClick={() => handleSelect(item.href)}
                          onMouseEnter={() => setSelectedIndex(globalIdx)}
                          className={cn(
                            'flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm transition-colors',
                            globalIdx === selectedIndex ? 'bg-accent text-accent-foreground' : 'text-foreground/80 hover:bg-accent/50',
                          )}
                        >
                          <Icon className="h-4 w-4 text-muted-foreground/50" strokeWidth={1.5} />
                          <span className="flex-1 text-left">{item.label}</span>
                          {item.shortcut && (
                            <kbd className="rounded border border-border/30 bg-background/50 px-1.5 py-0.5 text-[10px] text-muted-foreground/40">{item.shortcut}</kbd>
                          )}
                          {globalIdx === selectedIndex && (
                            <ArrowRight className="h-3.5 w-3.5 text-muted-foreground/40" strokeWidth={1.5} />
                          )}
                        </button>
                      )
                    })}
                  </div>
                ))
              ) : (
                <div className="flex flex-col items-center py-8 text-center">
                  <Search className="mb-2 h-8 w-8 text-muted-foreground/20" strokeWidth={1} />
                  <p className="text-sm text-muted-foreground/60">No results for &quot;{query}&quot;</p>
                  <p className="text-xs text-muted-foreground/40 mt-0.5">Try a different search term</p>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
