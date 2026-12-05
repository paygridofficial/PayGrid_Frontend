/** Shown while the data loads. Shapes mirror the real layout so nothing jumps. */
export default function OverviewSkeleton() {
  const block = "animate-pulse rounded-2xl bg-charcoal/8";
  return (
    <div role="status" aria-busy="true" className="space-y-8">
      <span className="sr-only">Loading your overview</span>
      <div className="flex items-end justify-between gap-4">
        <div className="space-y-2">
          <div className={`h-8 w-40 ${block}`} />
          <div className={`h-4 w-56 ${block}`} />
        </div>
        <div className={`h-10 w-48 ${block}`} />
      </div>
      <div className={`h-20 ${block}`} />
      <div className="grid gap-4 md:grid-cols-3">
        <div className={`h-40 ${block}`} />
        <div className={`h-40 ${block}`} />
        <div className={`h-40 ${block}`} />
      </div>
      <div className={`h-64 ${block}`} />
    </div>
  );
}
