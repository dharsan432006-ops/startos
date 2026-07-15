'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, Bot, User, Sparkles, Paperclip, StopCircle, Plus, Mic, Zap, History, MessageSquare } from 'lucide-react'

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

const suggestedPrompts = [
  'Analyze my startup idea for an AI-powered SaaS platform',
  'Help me improve my pitch deck',
  'What are the current trends in fintech?',
  'Generate a financial projection for my startup',
]

const conversations = [
  { id: 'c1', title: 'Market Analysis Q1', active: true, preview: 'Analyzed Q1 market trends...' },
  { id: 'c2', title: 'Pitch Deck Review', active: false, preview: 'Reviewed Series A deck...' },
  { id: 'c3', title: 'Investor Outreach', active: false, preview: 'Generated investor list...' },
  { id: 'c4', title: 'Financial Projections', active: false, preview: 'Created 3-year model...' },
]

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', role: 'assistant', content: "Hello! I'm your StartOS AI assistant. I can help you with market analysis, pitch decks, financial projections, investor matching, and more. What would you like to work on today?", timestamp: new Date() },
  ])
  const [input, setInput] = useState('')
  const [isStreaming, setIsStreaming] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => { messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [messages])

  const handleSend = async () => {
    if (!input.trim() || isStreaming) return

    const userMessage: Message = { id: Date.now().toString(), role: 'user', content: input.trim(), timestamp: new Date() }
    setMessages(prev => [...prev, userMessage])
    setInput('')
    setIsStreaming(true)

    const aiMessage: Message = { id: (Date.now() + 1).toString(), role: 'assistant', content: '', timestamp: new Date() }
    setMessages(prev => [...prev, aiMessage])

    const responses = [
      "I've analyzed your request. Here's what I found:",
      'Based on market data and industry trends, I recommend focusing on:',
      '1. Market size analysis shows a growing opportunity',
      '2. Key competitors include established players and emerging startups',
      '3. Your differentiation strategy should emphasize AI-native features',
      '',
      'Would you like me to dive deeper into any of these areas?',
    ]

    for (const line of responses) {
      await new Promise((r) => setTimeout(r, 80))
      setMessages(prev => {
        const updated = [...prev]
        const last = updated[updated.length - 1]
        if (last?.role === 'assistant') last.content += (last.content ? '\n' : '') + line
        return updated
      })
    }
    setIsStreaming(false)
  }

  return (
    <div className="flex h-[calc(100vh-6.5rem)] gap-4 lg:gap-5">
      {/* Chat Area */}
      <div className="flex flex-1 flex-col rounded-2xl border border-border/40 bg-card/50 card-shadow overflow-hidden">
        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 lg:p-6 space-y-4">
          <AnimatePresence>
            {messages.map((message) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 10, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                className={`flex gap-3 ${message.role === 'user' ? 'justify-end' : ''}`}
              >
                {message.role === 'assistant' && (
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-purple-600 shadow-lg shadow-primary/20">
                    <Bot className="h-4 w-4 text-white" />
                  </div>
                )}
                <div className={cn(
                  'max-w-[85%] lg:max-w-[70%] rounded-2xl px-4 py-3',
                  message.role === 'user'
                    ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/20'
                    : 'bg-card border border-border/30 card-shadow',
                )}>
                  <div className="whitespace-pre-wrap text-sm leading-relaxed">
                    {message.content}
                    {message.role === 'assistant' && isStreaming && messages[messages.length - 1]?.id === message.id && (
                      <span className="ml-1 inline-block h-4 w-1.5 bg-primary/60 animate-pulse rounded-sm" />
                    )}
                  </div>
                </div>
                {message.role === 'user' && (
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-foreground/20 to-foreground/5">
                    <User className="h-4 w-4 text-foreground/60" />
                  </div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
          <div ref={messagesEndRef} />
        </div>

        {/* Suggested Prompts */}
        {messages.length === 1 && (
          <div className="border-t border-border/30 px-4 lg:px-6 py-3">
            <p className="text-[10px] font-medium text-muted-foreground/50 uppercase tracking-wider mb-2">Suggested Prompts</p>
            <div className="flex flex-wrap gap-2">
              {suggestedPrompts.map((prompt) => (
                <button
                  key={prompt}
                  onClick={() => setInput(prompt)}
                  className="rounded-xl border border-border/30 bg-card/50 px-3 py-1.5 text-xs text-muted-foreground/70 transition-all hover:border-primary/30 hover:text-foreground hover:bg-primary/5 hover:shadow-sm"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input */}
        <div className="border-t border-border/30 p-3 lg:p-4">
          <div className="flex items-end gap-2 rounded-2xl border border-border/30 bg-card/80 p-2 focus-within:border-primary/40 focus-within:shadow-lg focus-within:shadow-primary/5 transition-all">
            <button className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-muted-foreground/50 hover:text-foreground hover:bg-accent/60 transition-all">
              <Paperclip className="h-4 w-4" strokeWidth={1.5} />
            </button>
            <textarea
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend() } }}
              placeholder="Ask anything about your startup..."
              rows={1}
              className="flex-1 resize-none bg-transparent px-2 py-2 text-sm outline-none placeholder:text-muted-foreground/40"
              style={{ maxHeight: '200px' }}
            />
            <button className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-muted-foreground/50 hover:text-foreground hover:bg-accent/60 transition-all">
              <Mic className="h-4 w-4" strokeWidth={1.5} />
            </button>
            {isStreaming ? (
              <button className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-destructive/10 text-destructive transition-all hover:bg-destructive/20">
                <StopCircle className="h-4 w-4" />
              </button>
            ) : (
              <button
                onClick={handleSend}
                disabled={!input.trim()}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:opacity-90 hover:shadow-xl hover:shadow-primary/30 disabled:opacity-50 disabled:shadow-none"
              >
                <Send className="h-4 w-4" />
              </button>
            )}
          </div>
          <p className="mt-2 text-center text-[10px] text-muted-foreground/40">
            StartOS AI may produce inaccurate information. Always verify critical decisions.
          </p>
        </div>
      </div>

      {/* Conversations Sidebar */}
      <div className="hidden lg:flex w-72 flex-col rounded-2xl border border-border/40 bg-card/50 card-shadow p-4">
        <button className="flex items-center gap-2 rounded-xl bg-primary/10 px-4 py-2.5 text-sm font-medium text-primary transition-all hover:bg-primary/20 mb-4">
          <Plus className="h-4 w-4" />
          New conversation
        </button>

        <div className="mb-3">
          <div className="flex items-center gap-1.5 px-1 mb-2">
            <History className="h-3 w-3 text-muted-foreground/50" strokeWidth={1.5} />
            <span className="text-[10px] font-medium text-muted-foreground/50 uppercase tracking-wider">Recent</span>
          </div>
          <div className="space-y-0.5">
            {conversations.map((chat) => (
              <button
                key={chat.id}
                className={cn(
                  'w-full flex items-start gap-2.5 rounded-xl px-3 py-2.5 text-left transition-all',
                  chat.active ? 'bg-accent/60' : 'hover:bg-accent/40',
                )}
              >
                <MessageSquare className="h-4 w-4 text-muted-foreground/50 mt-0.5 shrink-0" strokeWidth={1.5} />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-foreground truncate">{chat.title}</p>
                  <p className="text-[10px] text-muted-foreground/50 truncate">{chat.preview}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-auto pt-3 border-t border-border/30">
          <div className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-primary/5 to-purple-500/5 px-3 py-2.5">
            <Zap className="h-4 w-4 text-primary" />
            <div className="flex-1">
              <p className="text-xs font-medium text-foreground">AI Credits</p>
              <p className="text-[10px] text-muted-foreground/60">2,450 remaining this month</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function cn(...inputs: any[]) { return inputs.filter(Boolean).join(' ') }
