'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useReports, useGenerateReport } from '@/lib/hooks/useReports'
import { usePitchDecks } from '@/lib/hooks/usePitchDoctor'
import { Card, CardContent, CardHeader, CardTitle, CardDescription, Button, Badge, Skeleton, EmptyState, Input } from '@startos/ui'
import { FileText, Download, Plus, ArrowRight, AlertCircle, Clock, FileDown } from 'lucide-react'
import { toast } from 'sonner'
import { getReportDownloadUrl } from '@/lib/api/reports'

export default function ReportsPage() {
  const [page, setPage] = useState(1)
  const [showGenerate, setShowGenerate] = useState(false)
  const [reportTitle, setReportTitle] = useState('')
  const [selectedPitchId, setSelectedPitchId] = useState<string | undefined>()
  const { data, isLoading, error } = useReports(page, 20)
  const { data: decks } = usePitchDecks()
  const generateMutation = useGenerateReport()

  const handleGenerate = async () => {
    if (!reportTitle.trim()) {
      toast.error('Please enter a report title')
      return
    }
    try {
      const result = await generateMutation.mutateAsync({
        title: reportTitle,
        pitchAnalysisId: selectedPitchId,
      })
      toast.success('Report generated')
      setShowGenerate(false)
      setReportTitle('')
      setSelectedPitchId(undefined)
    } catch {
      toast.error('Failed to generate report')
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 shadow-lg shadow-blue-500/20">
            <FileText className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-semibold">Reports</h1>
            <p className="text-sm text-gray-500">Generate and download detailed PDF reports</p>
          </div>
        </div>
        <Button variant="gradient" size="sm" leftIcon={<Plus className="h-4 w-4" />} onClick={() => setShowGenerate(true)}>
          Generate Report
        </Button>
      </div>

      {showGenerate && (
        <Card className="border-indigo-200 bg-indigo-50/30">
          <CardContent className="space-y-4 pt-4">
            <h3 className="text-sm font-semibold text-gray-900">New Report</h3>
            <Input
              placeholder="Report title"
              value={reportTitle}
              onChange={(e) => setReportTitle(e.target.value)}
            />
            {decks && decks.length > 0 && (
              <select
                className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                value={selectedPitchId || ''}
                onChange={(e) => setSelectedPitchId(e.target.value || undefined)}
              >
                <option value="">Include all analysis data</option>
                {decks.map((d) => (
                  <option key={d.id} value={d.analyses?.[0]?.id}>
                    {d.name} {d.analyses?.[0]?.overallScore != null ? `(Score: ${d.analyses[0].overallScore})` : ''}
                  </option>
                ))}
              </select>
            )}
            <div className="flex gap-2 justify-end">
              <Button variant="ghost" size="sm" onClick={() => setShowGenerate(false)}>Cancel</Button>
              <Button
                variant="primary"
                size="sm"
                loading={generateMutation.isPending}
                onClick={handleGenerate}
              >
                Generate
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {isLoading && (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => <Skeleton key={i} className="h-24 w-full" />)}
        </div>
      )}

      {error && (
        <EmptyState
          icon={<AlertCircle className="h-12 w-12 text-red-400" />}
          title="Failed to load reports"
          description="There was an error loading your reports."
        />
      )}

      {!isLoading && !error && data?.data && data.data.length === 0 && (
        <EmptyState
          icon={<FileText className="h-12 w-12 text-gray-400" />}
          title="No reports yet"
          description="Generate your first investor-ready PDF report."
          action={
            <Button variant="gradient" leftIcon={<Plus className="h-4 w-4" />} onClick={() => setShowGenerate(true)}>
              Generate Your First Report
            </Button>
          }
        />
      )}

      {data?.data && data.data.length > 0 && (
        <div className="space-y-3">
          {data.data.map((report) => (
            <Card key={report.id} hover className="transition-shadow hover:shadow-md">
              <CardContent className="flex items-center justify-between py-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <FileDown className="h-4 w-4 text-gray-400 shrink-0" />
                    <h3 className="text-sm font-semibold text-gray-900 truncate">{report.title}</h3>
                    <Badge variant="outline" size="sm">
                      v{report.analysisVersion}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-3 mt-1 text-xs text-gray-500">
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {new Date(report.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0 ml-4">
                  <a
                    href={getReportDownloadUrl(report.id)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button variant="outline" size="sm" leftIcon={<Download className="h-3 w-3" />}>
                      Download
                    </Button>
                  </a>
                  <Link href={`/dashboard/reports/${report.id}`}>
                    <Button variant="ghost" size="sm" rightIcon={<ArrowRight className="h-3 w-3" />}>
                      View
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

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
    </div>
  )
}
