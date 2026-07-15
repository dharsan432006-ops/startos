'use client'

import { use } from 'react'
import Link from 'next/link'
import { usePitchAnalysis, usePitchDecks } from '@/lib/hooks/usePitchDoctor'
import { Card, CardContent, CardHeader, CardTitle, CardDescription, Button, Badge, Skeleton } from '@startos/ui'
import { ArrowLeft, FileText, Download, RotateCcw } from 'lucide-react'

function ScoreBar({ label, score, maxScore = 100 }: { label: string; score?: number | null; maxScore?: number }) {
  const value = score ?? 0
  const barWidth = Math.round((value / maxScore) * 100)
  return (
    <div className="flex items-center gap-3">
      <span className="text-xs text-gray-600 w-32 shrink-0">{label}</span>
      <div className="flex-1 h-2 rounded-full bg-gray-100 overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-500 ${
            value >= 80 ? 'bg-emerald-500' : value >= 60 ? 'bg-amber-500' : 'bg-red-500'
          }`}
          style={{ width: `${barWidth}%` }}
        />
      </div>
      <span className={`text-xs font-semibold w-8 text-right ${
        value >= 80 ? 'text-emerald-600' : value >= 60 ? 'text-amber-600' : 'text-red-600'
      }`}>
        {value}
      </span>
    </div>
  )
}

export default function AnalysisDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const { data: analysis, isLoading, error } = usePitchAnalysis(id)
  const { data: decks } = usePitchDecks()
  const deck = decks?.find((d) => d.analyses?.some((a) => a.id === id))

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-64" />
        <Skeleton className="h-48 w-full" />
        <Skeleton className="h-96 w-full" />
      </div>
    )
  }

  if (error || !analysis) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-center">
        <FileText className="h-16 w-16 text-gray-300 mb-4" />
        <h2 className="text-xl font-semibold text-gray-900">Analysis not found</h2>
        <p className="text-gray-500 mt-2">This analysis may have been deleted or does not exist.</p>
        <Link href="/dashboard/pitch-doctor">
          <Button variant="outline" className="mt-4" leftIcon={<ArrowLeft className="h-4 w-4" />}>
            Back to PitchDoctor
          </Button>
        </Link>
      </div>
    )
  }

  const scoreFields: { label: string; field: keyof typeof analysis; key?: string }[] = [
    { label: 'Problem Clarity', field: 'problemClarityScore' },
    { label: 'Solution Strength', field: 'solutionStrengthScore' },
    { label: 'Market Opportunity', field: 'marketOpportunityScore' },
    { label: 'Business Model', field: 'businessModelScore' },
    { label: 'Traction', field: 'tractionScore' },
    { label: 'Competitive Positioning', field: 'competitionScore' },
    { label: 'Go-to-Market', field: 'goToMarketScore' },
    { label: 'Financial Credibility', field: 'financialCredibilityScore' },
    { label: 'Team Strength', field: 'teamScore' },
    { label: 'Storytelling', field: 'storytellingScore' },
    { label: 'Investor Readiness', field: 'investorReadinessScore' },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href="/dashboard/pitch-doctor">
            <Button variant="ghost" size="sm" leftIcon={<ArrowLeft className="h-4 w-4" />}>
              Back
            </Button>
          </Link>
          <div>
            <h1 className="text-xl font-semibold text-gray-900">
              {deck?.name || 'Pitch Analysis'}
            </h1>
            <p className="text-sm text-gray-500">
              Analyzed {new Date(analysis.createdAt).toLocaleDateString()} · v{analysis.version}
              {analysis.aiModel ? ` · via ${analysis.aiModel}` : ''}
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Score Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-6 mb-6">
                <div className="flex flex-col items-center">
                  <div className="text-4xl font-bold text-indigo-600">
                    {analysis.overallScore ?? 'N/A'}
                  </div>
                  <span className="text-xs text-gray-500">Overall Score</span>
                </div>
                {analysis.confidenceScore != null && (
                  <div className="flex flex-col items-center">
                    <div className="text-2xl font-bold text-gray-700">
                      {Math.round(analysis.confidenceScore * 100)}%
                    </div>
                    <span className="text-xs text-gray-500">Confidence</span>
                  </div>
                )}
              </div>

              <div className="space-y-3">
                {scoreFields.map(({ label, field }) => (
                  <ScoreBar key={field} label={label} score={analysis[field] as number | null} />
                ))}
              </div>
            </CardContent>
          </Card>

          {analysis.summary && (
            <Card>
              <CardHeader>
                <CardTitle>Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-700 leading-relaxed">{analysis.summary}</p>
              </CardContent>
            </Card>
          )}

          {analysis.slideFeedback && analysis.slideFeedback.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Slide-by-Slide Feedback</CardTitle>
                <CardDescription>{analysis.slideFeedback.length} slides analyzed</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {analysis.slideFeedback.map((slide) => (
                  <div key={slide.id} className="rounded-lg border border-gray-200 p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-sm font-semibold text-gray-900">
                        Slide {slide.slideNumber}{slide.slideTitle ? `: ${slide.slideTitle}` : ''}
                      </h3>
                      {slide.score != null && (
                        <Badge variant={slide.score >= 80 ? 'success' : slide.score >= 60 ? 'warning' : 'destructive'} size="sm">
                          {slide.score}/100
                        </Badge>
                      )}
                    </div>
                    {slide.strengths && (
                      <p className="text-xs text-emerald-700 mb-1"><strong>Strengths:</strong> {slide.strengths}</p>
                    )}
                    {slide.weaknesses && (
                      <p className="text-xs text-red-700 mb-1"><strong>Weaknesses:</strong> {slide.weaknesses}</p>
                    )}
                    {slide.suggestions && (
                      <p className="text-xs text-indigo-700"><strong>Suggestions:</strong> {slide.suggestions}</p>
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>
          )}
        </div>

        <div className="space-y-6">
          {analysis.overallScore != null && (
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="primary" className="w-full" leftIcon={<Download className="h-4 w-4" />}>
                  Download Report
                </Button>
                <Button variant="outline" className="w-full" leftIcon={<RotateCcw className="h-4 w-4" />}>
                  Re-analyze
                </Button>
              </CardContent>
            </Card>
          )}

          {analysis.missingSlides && (
            <Card>
              <CardHeader>
                <CardTitle>Missing Slides</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-700">{analysis.missingSlides}</p>
              </CardContent>
            </Card>
          )}

          {analysis.strongestSlides && (
            <Card>
              <CardHeader>
                <CardTitle>Strongest Slides</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-emerald-700">{analysis.strongestSlides}</p>
              </CardContent>
            </Card>
          )}

          {analysis.weakestSlides && (
            <Card>
              <CardHeader>
                <CardTitle>Weakest Slides</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-red-700">{analysis.weakestSlides}</p>
              </CardContent>
            </Card>
          )}

          {analysis.likelyInvestorQuestions && (
            <Card>
              <CardHeader>
                <CardTitle>Likely Investor Questions</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-700 whitespace-pre-line">{analysis.likelyInvestorQuestions}</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
