'use client'

import { motion } from 'framer-motion'
import { FileText, Sparkles, Download, ExternalLink } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, Button, Badge } from '@startos/ui'

const docTypes = [
  { title: 'Business Plan', desc: 'Generate a comprehensive business plan with financials', icon: FileText, color: 'from-blue-500 to-indigo-600' },
  { title: 'Pitch Deck', desc: 'Create an investor-ready pitch deck presentation', icon: Sparkles, color: 'from-orange-500 to-red-500' },
  { title: 'Executive Summary', desc: 'One-page executive summary of your startup', icon: FileText, color: 'from-emerald-500 to-green-600' },
  { title: 'Market Report', desc: 'Detailed market analysis and competitive landscape', icon: FileText, color: 'from-violet-500 to-purple-600' },
  { title: 'Financial Model', desc: 'Three-statement financial model with projections', icon: FileText, color: 'from-amber-500 to-orange-600' },
  { title: 'Investor Update', desc: 'Monthly investor newsletter and progress report', icon: FileText, color: 'from-rose-500 to-pink-600' },
]

export default function DocumentGeneratorPage() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.15 }} className="space-y-5 lg:space-y-6">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 shadow-lg shadow-blue-500/20">
          <FileText className="h-5 w-5 text-white" />
        </div>
        <div>
          <h1 className="text-xl lg:text-2xl font-semibold tracking-tight">Document Generator</h1>
          <p className="text-sm text-muted-foreground/60">Generate business plans, pitch decks, reports, and more with AI</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
        {docTypes.map((doc, i) => (
          <motion.div key={doc.title} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.015 }}>
            <Card hover className="h-full">
              <CardContent className="flex flex-col items-center text-center py-6">
                <div className={cn('flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br shadow-lg mb-4', doc.color)}>
                  <doc.icon className="h-6 w-6 text-white" />
                </div>
                <CardTitle>{doc.title}</CardTitle>
                <p className="text-xs text-muted-foreground/60 mt-1 mb-4">{doc.desc}</p>
                <Button variant="primary" size="sm" className="w-full"><Sparkles className="h-3.5 w-3.5" /> Generate</Button>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}

function cn(...inputs: any[]) { return inputs.filter(Boolean).join(' ') }
