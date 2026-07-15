'use client'

import { motion } from 'framer-motion'
import { BookOpen, Sparkles, ExternalLink } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, Badge, Button } from '@startos/ui'
import { researchTopics } from '@/lib/mock-data'

export default function ResearchAssistantPage() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.15 }} className="space-y-5 lg:space-y-6">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-500 to-cyan-600 shadow-lg shadow-teal-500/20">
          <BookOpen className="h-5 w-5 text-white" />
        </div>
        <div>
          <h1 className="text-xl lg:text-2xl font-semibold tracking-tight">Research Assistant</h1>
          <p className="text-sm text-muted-foreground/60">AI-powered web research and report generation</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-5">
        {researchTopics.map((topic, i) => (
          <motion.div key={topic.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.025 }}>
            <Card hover className="h-full">
              <CardHeader className="flex-row items-start justify-between">
                <div className="flex-1 min-w-0">
                  <CardTitle className="line-clamp-1">{topic.title}</CardTitle>
                  <CardDescription>{topic.source} · {topic.date}</CardDescription>
                </div>
                <Badge variant="primary" size="sm">{topic.relevanceScore}% relevant</Badge>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-muted-foreground/70 leading-relaxed line-clamp-3">{topic.summary}</p>
                <Button variant="outline" size="sm" className="mt-3" rightIcon={<ExternalLink className="h-3 w-3" />}>Read Report</Button>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
