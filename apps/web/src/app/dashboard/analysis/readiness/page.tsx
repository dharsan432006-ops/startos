'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useReadinessScore, useReadinessHistory } from '@/lib/hooks/useAnalysis'
import { usePitchDecks } from '@/lib/hooks/usePitchDoctor'
import { Card, CardContent, CardHeader, CardTitle, CardDescription, Button, Badge, ProgressBar, Skeleton, EmptyState } from '@startos/ui'
import { Activity, TrendingUp, RotateCcw, AlertTriangle, CheckCircle2, Lightbulb, BarChart3, Clock, ArrowRight } from 'lucide-react'
import { toast } from 'sonner'

function CategoryCard({ name, score, maxScore, reason, missingData }: {
  name: string; score: number; maxScore: number; reason: string; missingData: string | null
}) {
  const pct = Math.round((score / maxScore) * 100)
  return (
    <div className="rounded-xl border border-gray-200 p-4">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-sm font-semibold text-gray-900">{name}</h3>
        <span className={`text-xs font-bold ${pct >= 80 ? 'text-emerald-600' : pct >= 60 ? 'text-amber-600' : 'text-red-600'}`}>
          {score}/{maxScore}
        </span>
      </div>
      <ProgressBar value={pct} variant={pct >= 80 ? 'success' : pct >= 60 ? 'warning' : 'destructive'} size="sm" />
      <p className="text-xs text-gray-500 mt-2">{reason}</p>
      {missingData && (
        <p className="text-xs text-amber-600 mt-1 italic">Missing: {missingData}</p>
      )}
    </div>
  )
}

export default function ReadinessPage() {
  const [selectedDeck, setSelectedDeck] = useState<string | undefined>()
  const { data: decks } = usePitchDecks()
  const calcMutation = useReadinessScore(selectedDeck)
  const { data: history, isLoading: historyLoading } = useReadinessHistory()

  const handleCalculate = () => {
    calcMutation.mutate(undefined, {
      onSuccess: () => toast.success('Readiness score calculated'),
      onError: () => toast.error('Failed to calculate readiness'),
    })
  }

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 shadow-lg shadow-indigo-500/20">
            <Activity className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-semibold">Readiness Score</h1>
            <p className="text-sm text-gray-500">Evaluate your startup across 10 weighted categories</p>
          </div>
        </div>
        <Button
          variant="gradient"
          size="sm"
          leftIcon={<BarChart3 className="h-4 w-4" />}
          loading={calcMutation.isPending}
          onClick={handleCalculate}
        >
          Calculate Score
        </Button>
      </div>

      {/* Loading */}
      {calcMutation.isPending && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <Skeleton key={i} className="h-32 w-full" />
          ))}
        </div>
      )}

      {/* Results */}
      {calcMutation.data && (
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Overall Readiness</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-6">
                <div className="flex flex-col items-center">
                  <div className={`text-5xl font-bold ${
                    calcMutation.data.overallScore >= 80 ? 'text-emerald-600' :
                    calcMutation.data.overallScore >= 60 ? 'text-amber-600' : 'text-red-600'
                  }`}>
                    {calcMutation.data.overallScore}
                  </div>
                  <span className="text-xs text-gray-500 mt-1">/100</span>
                </div>
                <div className="flex-1 space-y-2">
                  <ProgressBar
                    value={calcMutation.data.overallScore}
                    variant={calcMutation.data.overallScore >= 80 ? 'success' : calcMutation.data.overallScore >= 60 ? 'warning' : 'destructive'}
                    size="lg"
                  />
                  <div className="flex items-center gap-3 text-xs text-gray-500">
                    <Badge variant={
                      calcMutation.data.confidenceLevel === 'HIGH' ? 'success' :
                      calcMutation.data.confidenceLevel === 'MEDIUM' ? 'warning' : 'destructive'
                    } size="sm">
                      {calcMutation.data.confidenceLevel} confidence
                    </Badge>
                    {calcMutation.data.missingDataPenalty > 0 && (
                      <span>Penalty: -{calcMutation.data.missingDataPenalty}pts</span>
                    )}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-500" /> Strengths</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {calcMutation.data.strengths?.map((s, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                        <span className="mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                        {s}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2"><Lightbulb className="h-4 w-4 text-indigo-500" /> Recommended Action</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-700">{calcMutation.data.recommendedAction}</p>
                </CardContent>
              </Card>
            </div>
            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2"><AlertTriangle className="h-4 w-4 text-red-500" /> Critical Gaps</CardTitle>
                </CardHeader>
                <CardContent>
                  {calcMutation.data.criticalGaps?.length > 0 ? (
                    <ul className="space-y-2">
                      {calcMutation.data.criticalGaps.map((g, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                          <span className="mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full bg-red-500" />
                          {g}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-sm text-emerald-600">No critical gaps identified</p>
                  )}
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2"><AlertTriangle className="h-4 w-4 text-amber-500" /> Top Risk</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-700">{calcMutation.data.topRisk}</p>
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {calcMutation.data.categories?.map((cat, i) => (
              <CategoryCard key={i} {...cat} />
            ))}
          </div>
        </div>
      )}

      {!calcMutation.data && !calcMutation.isPending && (
        <EmptyState
          icon={<BarChart3 className="h-12 w-12 text-gray-400" />}
          title="No readiness score yet"
          description="Calculate your startup's readiness score across 10 weighted categories including team, market, product, traction, and more."
          action={
            <Button variant="gradient" leftIcon={<BarChart3 className="h-4 w-4" />} onClick={handleCalculate}>
              Calculate Readiness Score
            </Button>
          }
        />
      )}

      {history && history.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Score History</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {history.map((item) => (
                <div key={item.id} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                  <div className="flex items-center gap-3">
                    <Clock className="h-4 w-4 text-gray-400" />
                    <span className="text-sm text-gray-600">{new Date(item.createdAt).toLocaleDateString()}</span>
                    <div className="flex gap-2">
                      {item.categories?.map((c, i) => (
                        <div key={i} className="flex items-center gap-1">
                          <div className={`h-2 w-2 rounded-full ${
                            (c.score / c.maxScore) >= 0.8 ? 'bg-emerald-500' :
                            (c.score / c.maxScore) >= 0.6 ? 'bg-amber-500' : 'bg-red-500'
                          }`} />
                          <span className="text-[10px] text-gray-400">{c.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-gray-900">{item.overallScore}</span>
                    {item.changeFromLast != null && (
                      <span className={`text-xs ${item.changeFromLast >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                        {item.changeFromLast >= 0 ? '+' : ''}{item.changeFromLast}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
