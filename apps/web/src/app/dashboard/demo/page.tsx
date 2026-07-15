'use client'

import { useDemoWorkspace, useResetDemo, useDemoStatus } from '@/lib/hooks/useDemo'
import { Card, CardContent, CardHeader, CardTitle, CardDescription, Button, Badge, Skeleton, EmptyState } from '@startos/ui'
import { Sparkles, RotateCcw, CheckCircle2, AlertCircle, Rocket, FileText, Activity, BarChart3 } from 'lucide-react'
import Link from 'next/link'
import { toast } from 'sonner'

export default function DemoWorkspacePage() {
  const { data: workspace, isLoading: wsLoading, error: wsError } = useDemoWorkspace()
  const { data: status, isLoading: statusLoading } = useDemoStatus()
  const resetMutation = useResetDemo()

  const handleReset = () => {
    if (!confirm('This will reset all demo data. Continue?')) return
    resetMutation.mutate(undefined, {
      onSuccess: () => toast.success('Demo data reset successfully'),
      onError: () => toast.error('Failed to reset demo data'),
    })
  }

  if (wsLoading || statusLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-64" />
        <Skeleton className="h-48 w-full" />
        <Skeleton className="h-64 w-full" />
      </div>
    )
  }

  if (wsError) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-500 to-orange-500 shadow-lg shadow-amber-500/20">
            <Sparkles className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-semibold">Demo Workspace</h1>
          </div>
        </div>
        <EmptyState
          icon={<Rocket className="h-12 w-12 text-gray-400" />}
          title="No demo workspace"
          description="Create a demo workspace to explore StartOS features with sample data."
          action={
            <Button
              variant="gradient"
              leftIcon={<Sparkles className="h-4 w-4" />}
              loading={resetMutation.isPending}
              onClick={() => resetMutation.mutate(undefined, {
                onSuccess: () => toast.success('Demo workspace created'),
                onError: () => toast.error('Failed to create demo workspace'),
              })}
            >
              Create Demo Workspace
            </Button>
          }
        />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-500 to-orange-500 shadow-lg shadow-amber-500/20">
            <Sparkles className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-semibold">Demo Workspace</h1>
            <p className="text-sm text-gray-500">Explore StartOS features with pre-loaded demo data</p>
          </div>
        </div>
        <Button
          variant="outline"
          size="sm"
          leftIcon={<RotateCcw className="h-4 w-4" />}
          loading={resetMutation.isPending}
          onClick={handleReset}
        >
          Reset Demo Data
        </Button>
      </div>

      {workspace && (
        <Card className="border-amber-200">
          <CardHeader>
            <div className="flex items-center gap-2">
              <CardTitle>{workspace.name}</CardTitle>
              <Badge variant="warning" size="sm">Demo</Badge>
            </div>
            <CardDescription>{workspace.description}</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-4">
              This demo workspace contains sample data including the NovaFlow pitch deck,
              analysis, readiness scores, and investor data. Use it to explore all features.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Link href="/dashboard/pitch-doctor">
                <Card hover className="p-4 text-center cursor-pointer">
                  <FileText className="h-8 w-8 mx-auto text-orange-500 mb-2" />
                  <p className="text-sm font-medium text-gray-900">Pitch Deck</p>
                  <p className="text-xs text-gray-500">NovaFlow sample deck</p>
                </Card>
              </Link>
              <Link href="/dashboard/analysis/readiness">
                <Card hover className="p-4 text-center cursor-pointer">
                  <BarChart3 className="h-8 w-8 mx-auto text-indigo-500 mb-2" />
                  <p className="text-sm font-medium text-gray-900">Readiness Score</p>
                  <p className="text-xs text-gray-500">Pre-calculated scores</p>
                </Card>
              </Link>
              <Link href="/dashboard/startup-profile">
                <Card hover className="p-4 text-center cursor-pointer">
                  <Activity className="h-8 w-8 mx-auto text-emerald-500 mb-2" />
                  <p className="text-sm font-medium text-gray-900">Startup Profile</p>
                  <p className="text-xs text-gray-500">Complete demo profile</p>
                </Card>
              </Link>
            </div>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>What's Included</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-gray-900">Sample Startup Profile</p>
                <p className="text-xs text-gray-500">NovaFlow - AI-powered email startup with complete profile data</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-gray-900">Pitch Deck & Analysis</p>
                <p className="text-xs text-gray-500">Sample pitch deck with AI-powered analysis and slide feedback</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-gray-900">Readiness Score</p>
                <p className="text-xs text-gray-500">10-category weighted scoring with confidence levels</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-gray-900">Investor Data</p>
                <p className="text-xs text-gray-500">Sample investor profiles for testing</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Status</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-2">
            <div className={`h-2.5 w-2.5 rounded-full ${status?.initialized ? 'bg-emerald-500' : 'bg-amber-500'}`} />
            <span className="text-sm text-gray-700">
              {status?.initialized ? 'Demo workspace is active and ready' : 'Demo workspace needs initialization'}
            </span>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
