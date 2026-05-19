import { Skeleton } from "@/components/ui/skeleton";

export default function LinksLoading() {
  return (
    <div>
      {/* Header skeleton */}
      <div className="mb-6 flex items-center justify-between">
        <div className="flex flex-col gap-2">
          <Skeleton className="h-7 w-32 bg-white/5" />
          <Skeleton className="h-4 w-20 bg-white/5" />
        </div>
        <Skeleton className="h-9 w-28 bg-white/5" />
      </div>

      {/* Filters skeleton */}
      <div className="mb-6 flex gap-3">
        <Skeleton className="h-9 flex-1 bg-white/5" />
        <Skeleton className="h-9 w-44 bg-white/5" />
        <Skeleton className="h-9 w-36 bg-white/5" />
      </div>

      {/* Cards grid skeleton */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="glass flex flex-col overflow-hidden rounded-2xl"
          >
            <Skeleton className="h-40 w-full rounded-none bg-white/5" />
            <div className="flex flex-col gap-3 p-4">
              <Skeleton className="h-4 w-3/4 bg-white/5" />
              <Skeleton className="h-3 w-full bg-white/5" />
              <Skeleton className="h-3 w-1/2 bg-white/5" />
              <div className="mt-2 flex gap-2">
                <Skeleton className="h-7 w-16 bg-white/5" />
                <Skeleton className="h-7 w-16 bg-white/5" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
