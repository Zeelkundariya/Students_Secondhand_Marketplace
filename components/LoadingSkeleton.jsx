export default function LoadingSkeleton({ count = 8 }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="bg-campus-surface rounded-2xl border border-campus-border overflow-hidden shadow-sm animate-pulse flex flex-col h-full"
        >
          {/* Image skeleton */}
          <div className="aspect-[4/3] bg-campus-burgundy-light/40 w-full" />

          {/* Content skeleton */}
          <div className="p-4 space-y-3 flex-grow flex flex-col justify-between">
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <div className="h-3 bg-campus-border rounded w-1/3" />
                <div className="h-3 bg-campus-border rounded w-1/4" />
              </div>
              <div className="h-5 bg-campus-border/80 rounded w-4/5" />
              <div className="h-6 bg-campus-border rounded w-1/2 mt-2" />
            </div>

            <div className="pt-2 border-t border-campus-border/40 flex justify-between">
              <div className="h-3 bg-campus-border rounded w-2/5" />
              <div className="h-3 bg-campus-border rounded w-1/4" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
