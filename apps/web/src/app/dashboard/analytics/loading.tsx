import { Skeleton, SkeletonCard, SkeletonTable } from '@startos/ui'

export default function AnalyticsLoading() {
  return (
    <div className="space-y-5 lg:space-y-6 animate-in fade-in duration-300">
      <div className="flex items-start justify-between gap-4">
        <div>
          <Skeleton className="h-7 w-32 mb-2" />
          <Skeleton className="h-4 w-56" />
        </div>
        <div className="flex items-center gap-2">
          <Skeleton className="h-8 w-20 rounded-xl" />
          <Skeleton className="h-8 w-20 rounded-xl" />
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-5">
        <div className="rounded-2xl border border-border/50 bg-card p-5">
          <Skeleton className="h-5 w-36 mb-1" />
          <Skeleton className="h-3 w-48 mb-4" />
          <div className="flex h-56 items-end gap-1.5">
            {Array.from({ length: 12 }).map((_, i) => (
              <Skeleton key={i} className="flex-1 rounded-lg" style={{ height: `${30 + Math.random() * 70}%` }} />
            ))}
          </div>
        </div>
        <div className="rounded-2xl border border-border/50 bg-card p-5">
          <Skeleton className="h-5 w-32 mb-1" />
          <Skeleton className="h-3 w-44 mb-4" />
          <div className="flex h-56 items-end gap-1.5">
            {Array.from({ length: 12 }).map((_, i) => (
              <Skeleton key={i} className="flex-1 rounded-lg" style={{ height: `${30 + Math.random() * 70}%` }} />
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-border/50 bg-card p-5">
        <Skeleton className="h-5 w-40 mb-1" />
        <Skeleton className="h-3 w-56 mb-4" />
        <SkeletonTable rows={6} />
      </div>
    </div>
  )
}
