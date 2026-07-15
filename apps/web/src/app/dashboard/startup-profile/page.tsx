'use client'

import { useStartupProfile } from '@/lib/hooks/useStartupProfile'
import { StartupProfileForm } from '@/components/startup/StartupProfileForm'
import { Card, CardContent, CardDescription, CardHeader, CardTitle, ProgressBar } from '@startos/ui'
import { Skeleton } from '@startos/ui'
import { CheckCircle2, AlertCircle } from 'lucide-react'

export default function StartupProfilePage() {
  const { data: profile, isLoading, error } = useStartupProfile()

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div>
          <Skeleton className="h-8 w-64" />
          <Skeleton className="mt-2 h-4 w-96" />
        </div>
        <Skeleton className="h-96 w-full" />
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex items-center justify-center p-12">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-red-600">
              <AlertCircle className="h-5 w-5" />
              Error Loading Profile
            </CardTitle>
            <CardDescription>
              Could not load your startup profile. Please try again.
            </CardDescription>
          </CardHeader>
        </Card>
      </div>
    )
  }

  const completion = profile?.completionPercentage ?? 0

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Startup Profile</h1>
        <p className="mt-1 text-sm text-gray-500">
          Your startup profile is the source of truth for all AI analysis.
          Complete it to get more accurate insights.
        </p>
      </div>

      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-700">Profile Completion</p>
              <p className="text-xs text-gray-500">
                {completion < 100
                  ? 'Complete all sections for the best analysis'
                  : 'Your profile is complete'}
              </p>
            </div>
            <div className="flex items-center gap-3">
              {completion >= 80 && <CheckCircle2 className="h-5 w-5 text-green-500" />}
              <span className="text-2xl font-bold text-indigo-600">{completion}%</span>
            </div>
          </div>
          <ProgressBar value={completion} className="mt-3" />
        </CardContent>
      </Card>

      <StartupProfileForm initialData={profile as unknown as Record<string, unknown> | null} />
    </div>
  )
}
