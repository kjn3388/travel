function cx(...p: (string | false | undefined)[]) {
  return p.filter(Boolean).join(" ");
}

export function Skeleton({ className }: { className?: string }) {
  return <div className={cx("animate-pulse rounded-2xl bg-[var(--tv-card)]", className)} aria-hidden />;
}

/** Matches plan form layout while generating. */
export function PlanFormSkeleton() {
  return (
    <div className="mx-auto max-w-xl space-y-8 py-4">
      <div className="space-y-3 text-center">
        <Skeleton className="mx-auto h-3 w-28" />
        <Skeleton className="mx-auto h-9 w-[min(100%,28rem)] max-w-md" />
        <Skeleton className="mx-auto h-4 w-full max-w-lg" />
      </div>
      <div className="rounded-3xl border border-[var(--tv-border)]/80 bg-[var(--tv-surface)]/90 p-6 shadow-[var(--tv-shadow)] sm:p-8">
        <Skeleton className="h-7 w-40" />
        <Skeleton className="mt-4 h-4 w-full" />
        <div className="mt-8 space-y-5">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i}>
              <Skeleton className="h-3 w-24" />
              <Skeleton className="mt-2 h-12 w-full" />
            </div>
          ))}
        </div>
        <div className="mt-10 flex gap-3">
          <Skeleton className="h-12 flex-1 rounded-full" />
          <Skeleton className="h-12 flex-1 rounded-full" />
        </div>
      </div>
    </div>
  );
}

/** Hero + day placeholders while itinerary regenerates. */
export function ItineraryPageSkeleton() {
  return (
    <div className="space-y-10 py-2">
      <div className="flex flex-col gap-4 sm:flex-row sm:justify-between">
        <div className="max-w-2xl space-y-3">
          <Skeleton className="h-3 w-32" />
          <Skeleton className="h-10 w-full max-w-lg" />
          <Skeleton className="h-4 w-64" />
        </div>
        <div className="flex gap-2">
          <Skeleton className="h-12 w-32 rounded-full" />
          <Skeleton className="h-12 w-36 rounded-full" />
        </div>
      </div>
      <Skeleton className="h-28 w-full rounded-3xl" />
      <div className="space-y-4">
        <Skeleton className="h-6 w-40" />
        {[1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-64 w-full rounded-3xl" />
        ))}
      </div>
    </div>
  );
}
