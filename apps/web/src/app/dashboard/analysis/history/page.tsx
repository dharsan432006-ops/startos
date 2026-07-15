'use client'

import { useReadinessHistory } from '@/lib/hooks/useAnalysis'
import { useAnalysisHistory } from '@/lib/hooks/usePitchDoctor'
import { Card, CardContent, CardHeader, CardTitle, CardDescription, Badge, Skeleton, EmptyState } from '@startos/ui'
import { Clock, Activity, FileText, ArrowRight, AlertCircle } from 'lucide-react'
import Link from 'next/link'

export default function AnalysisHistoryPage() {
  const { data: readinessHistory, isLoading: rhLoading } = useReadinessHistory()
  const { data: pitchHistory, isLoading: phLoading } = useAnalysisHistory()

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 shadow-lg shadow-indigo-500/20">
          <Clock className="h-5 w-5 text-white" />
        </div>
        <div>
          <h1 className="text-xl font-semibold">Analysis History</h1>
          <p className="text-sm text-gray-500">Track your pitch analyses and readiness scores over time</p>
        </div>
      </div>

      <div className="space-y-8">
        {/* Pitch Deck Analyses */}
        <div>
          <h2 className="text-base font-semibold text-gray-900 mb-3 flex items-center gap-2">
            <FileText className="h-4 w-4 text-gray-500" />
            Pitch Deck Analyses
          </h2>

          {phLoading && (
            <div className="space-y-3">
              {[1, 2, 3].map((i) => <Skeleton key={i} className="h-16 w-full" />)}
            </div>
          )}

          {pitchHistory?.data && pitchHistory.data.length > 0 ? (
            <div className="space-y-2">
              {pitchHistory.data.map((item) => (
                <Link key={item.id} href={`/dashboard/pitch-doctor/analysis/${item.id}`}>
                  <Card hover className="transition-shadow hover:shadow-md">
                    <CardContent className="flex items-center justify-between py-3">
                      <div>
                        <h3 className="text-sm font-semibold text-gray-900">{item.deckName}</h3>
                        <p className="text-xs text-gray-500">
                          {new Date(item.createdAt).toLocaleDateString()} · v{item.version}
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        {item.overallScore != null && (
                          <Badge variant={
                            item.overallScore >= 80 ? 'success' : item.overallScore >= 60 ? 'warning' : 'destructive'
                          } size="sm">
                            {item.overallScore}
                          </Badge>
                        )}
                        <ArrowRight className="h-4 w-4 text-gray-300" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          ) : !phLoading && (
            <EmptyState
              icon={<FileText className="h-8 w-8 text-gray-300" />}
              title="No pitch analyses yet"
              description="Upload a pitch deck to get started"
            />
          )}
        </div>

        {/* Readiness Score History */}
        <div>
          <h2 className="text-base font-semibold text-gray-900 mb-3 flex items-center gap-2">
            <Activity className="h-4 w-4 text-gray-500" />
            Readiness Score History
          </h2>

          {rhLoading && (
            <div className="space-y-3">
              {[1, 2, 3].map((i) => <Skeleton key={i} className="h-16 w-full" />)}
            </div>
          )}

          {readinessHistory && readinessHistory.length > 0 ? (
            <div className="space-y-2">
              {readinessHistory.map((item) => (
                <Card key={item.id}>
                  <CardContent className="flex items-center justify-between py-3">
                    <div>
                      <h3 className="text-sm font-semibold text-gray-900">
                        Score: {item.overallScore}/100
                      </h3>
                      <p className="text-xs text-gray-500">
                        {new Date(item.createdAt).toLocaleDateString()}
                        {item.categories?.length > 0 && ` · ${item.categories.length} categories`}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      {item.changeFromLast != null && (
                        <span className={`text-xs font-medium ${
                          item.changeFromLast >= 0 ? 'text-emerald-600' : 'text-red-600'
                        }`}>
                          {item.changeFromLast >= 0 ? '+' : ''}{item.changeFromLast} pts
                        </span>
                      )}
                      <Link href="/dashboard/analysis/readiness">
                        <Badge variant="outline" size="sm" className="cursor-pointer">View</Badge>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : !rhLoading && (
            <EmptyState
              icon={<Activity className="h-8 w-8 text-gray-300" />}
              title="No readiness scores yet"
              description="Calculate your readiness score to see history here"
            />
          )}
        </div>
      </div>
    </div>
  )
}
