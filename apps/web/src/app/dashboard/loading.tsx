import { Skeleton, SkeletonCard } from '@startos/ui'

export default function DashboardLoading() {
  return (
    <div className="space-y-5 lg:space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <Skeleton className="h-7 w-48 mb-2" />
          <Skeleton className="h-4 w-64" />
        </div>
        <div className="flex items-center gap-2">
          <Skeleton className="h-8 w-32 rounded-xl" />
          <Skeleton className="h-8 w-24 rounded-xl" />
        </div>
      </div>

      {/* KPI Cards Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 lg:gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>

      {/* Widget Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
        {/* Revenue Chart */}
        <div className="md:col-span-2 lg:col-span-2">
          <div className="rounded-2xl border border-border/50 bg-card p-5">
            <Skeleton className="h-5 w-40 mb-1" />
            <Skeleton className="h-3 w-56 mb-4" />
            <div className="flex h-52 items-end gap-1.5">
              {Array.from({ length: 12 }).map((_, i) => (
                <Skeleton
                  key={i}
                  className="flex-1 rounded-lg"
                  style={{ height: `${40 + Math.random() * 60}%` }}
                />
              ))}
            </div>
          </div>
        </div>
        {/* AI Insights */}
        <div className="md:col-span-1">
          <div className="rounded-2xl border border-border/50 bg-card p-5">
            <Skeleton className="h-5 w-24 mb-1" />
            <Skeleton className="h-3 w-40 mb-4" />
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="flex gap-3 mb-3">
                <Skeleton className="h-8 w-8 rounded-lg shrink-0" />
                <div className="flex-1">
                  <Skeleton className="h-4 w-full mb-1" />
                  <Skeleton className="h-3 w-3/4" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tasks */}
        <div className="md:col-span-1">
          <SkeletonCard />
        </div>
        {/* Calendar */}
        <div className="md:col-span-1">
          <SkeletonCard />
        </div>
        {/* Investors */}
        <div className="md:col-span-1">
          <SkeletonCard />
        </div>
        {/* Competitors */}
        <div className="md:col-span-1">
          <SkeletonCard />
        </div>
        {/* Activity */}
        <div className="md:col-span-1">
          <SkeletonCard />
        </div>
      </div>
    </div>
  )
}
