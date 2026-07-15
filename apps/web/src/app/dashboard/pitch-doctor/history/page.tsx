'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useAnalysisHistory } from '@/lib/hooks/usePitchDoctor'
import { Card, CardContent, CardHeader, CardTitle, CardDescription, Button, Badge, Skeleton, EmptyState } from '@startos/ui'
import { Clock, FileText, ArrowRight, AlertCircle, Search } from 'lucide-react'
import { Input } from '@startos/ui'

export default function AnalysisHistoryPage() {
  const [page, setPage] = useState(1)
  const [search, setSearch] = useState('')
  const { data, isLoading, error } = useAnalysisHistory(page, 20)

  const filtered = data?.data?.filter((item) =>
    !search || item.deckName.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-gray-900">Analysis History</h1>
          <p className="text-sm text-gray-500">View all your pitch deck analyses</p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            className="w-full rounded-lg border border-gray-200 pl-9 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="Search by deck name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {isLoading && (
        <div className="space-y-3">
          {[1, 2, 3, 4, 5].map((i) => (
            <Skeleton key={i} className="h-20 w-full" />
          ))}
        </div>
      )}

      {error && (
        <EmptyState
          icon={<AlertCircle className="h-12 w-12 text-red-400" />}
          title="Failed to load history"
          description="There was an error loading your analysis history."
        />
      )}

      {!isLoading && filtered && filtered.length === 0 && (
        <EmptyState
          icon={<Clock className="h-12 w-12 text-gray-400" />}
          title={search ? 'No matching analyses' : 'No analyses yet'}
          description={search ? 'Try a different search term' : 'Upload a pitch deck to get started'}
          action={
            !search ? (
              <Link href="/dashboard/pitch-doctor">
                <Button variant="gradient" leftIcon={<FileText className="h-4 w-4" />}>
                  Go to PitchDoctor
                </Button>
              </Link>
            ) : undefined
          }
        />
      )}

      {!isLoading && filtered && filtered.length > 0 && (
        <>
          <div className="space-y-3">
            {filtered.map((item) => (
              <Link key={item.id} href={`/dashboard/pitch-doctor/analysis/${item.id}`}>
                <Card hover className="transition-shadow hover:shadow-md">
                  <CardContent className="flex items-center justify-between py-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm font-semibold text-gray-900 truncate">{item.deckName}</h3>
                        {item.aiModel && (
                          <Badge variant="outline" size="sm">
                            {item.aiModel}
                          </Badge>
                        )}
                      </div>
                      <div className="flex items-center gap-3 mt-1 text-xs text-gray-500">
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {new Date(item.createdAt).toLocaleDateString()}
                        </span>
                        <span>v{item.version}</span>
                        {item.completedRecommendations > 0 && (
                          <span className="text-emerald-600">{item.completedRecommendations} completed</span>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-3 shrink-0 ml-4">
                      {item.overallScore != null && (
                        <div className="text-right">
                          <div className={`text-lg font-bold ${
                            item.overallScore >= 80 ? 'text-emerald-600' :
                            item.overallScore >= 60 ? 'text-amber-600' : 'text-red-600'
                          }`}>
                            {item.overallScore}
                          </div>
                          <div className="text-[10px] text-gray-400">/100</div>
                        </div>
                      )}
                      <ArrowRight className="h-4 w-4 text-gray-300" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>

          {data?.pagination && data.pagination.totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 pt-4">
              <Button
                variant="outline"
                size="sm"
                disabled={page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
              >
                Previous
              </Button>
              <span className="text-sm text-gray-500">
                Page {page} of {data.pagination.totalPages}
              </span>
              <Button
                variant="outline"
                size="sm"
                disabled={page >= data.pagination.totalPages}
                onClick={() => setPage((p) => p + 1)}
              >
                Next
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  )
}
