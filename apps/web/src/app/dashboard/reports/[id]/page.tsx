'use client'

import { use } from 'react'
import Link from 'next/link'
import { useReport } from '@/lib/hooks/useReports'
import { Card, CardContent, CardHeader, CardTitle, CardDescription, Button, Badge, Skeleton } from '@startos/ui'
import { ArrowLeft, Download, FileText, Clock } from 'lucide-react'
import { getReportDownloadUrl } from '@/lib/api/reports'

export default function ReportDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const { data: report, isLoading, error } = useReport(id)

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-64" />
        <Skeleton className="h-48 w-full" />
        <Skeleton className="h-96 w-full" />
      </div>
    )
  }

  if (error || !report) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-center">
        <FileText className="h-16 w-16 text-gray-300 mb-4" />
        <h2 className="text-xl font-semibold text-gray-900">Report not found</h2>
        <p className="text-gray-500 mt-2">This report may have been deleted or does not exist.</p>
        <Link href="/dashboard/reports">
          <Button variant="outline" className="mt-4" leftIcon={<ArrowLeft className="h-4 w-4" />}>
            Back to Reports
          </Button>
        </Link>
      </div>
    )
  }

  const contentHtml = report.content?.html as string | undefined

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href="/dashboard/reports">
            <Button variant="ghost" size="sm" leftIcon={<ArrowLeft className="h-4 w-4" />}>
              Back
            </Button>
          </Link>
          <div>
            <h1 className="text-xl font-semibold text-gray-900">{report.title}</h1>
            <p className="text-sm text-gray-500 flex items-center gap-2">
              <Clock className="h-3 w-3" />
              Generated {new Date(report.createdAt).toLocaleDateString()}
              · v{report.analysisVersion ?? '1'}
            </p>
          </div>
        </div>
        <a
          href={getReportDownloadUrl(report.id)}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Button variant="gradient" size="sm" leftIcon={<Download className="h-4 w-4" />}>
            Download PDF
          </Button>
        </a>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Report Content</CardTitle>
              <CardDescription>
                Report type: {report.type?.replace(/_/g, ' ').toLowerCase()}
                · Status: {report.status?.toLowerCase()}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {contentHtml ? (
                <iframe
                  srcDoc={contentHtml}
                  className="w-full h-[600px] rounded-lg border border-gray-200"
                  title="Report preview"
                />
              ) : (
                <p className="text-sm text-gray-500 italic">No content available. Download the PDF for the full report.</p>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Info</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Version</span>
                <span className="font-medium">{report.analysisVersion ?? '1'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Status</span>
                <span className="font-medium">{report.status?.toLowerCase()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Generated</span>
                <span className="font-medium">{new Date(report.createdAt).toLocaleDateString()}</span>
              </div>
            </CardContent>
          </Card>

          <a
            href={getReportDownloadUrl(report.id)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button variant="primary" className="w-full" leftIcon={<Download className="h-4 w-4" />}>
              Download PDF
            </Button>
          </a>
        </div>
      </div>
    </div>
  )
}
