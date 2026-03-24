import { Skeleton } from "@/components/ui/skeleton";

export default function JobDetailLoading() {
  return (
    <main className="space-y-8 px-4 py-6 sm:px-6">
      <div className="space-y-3">
        <Skeleton className="h-4 w-36" />
        <Skeleton className="h-10 w-80" />
        <Skeleton className="h-4 w-64" />
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.65fr)_minmax(320px,0.95fr)]">
        <div className="space-y-6">
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <Skeleton key={index} className="h-28 rounded-xl" />
            ))}
          </div>
          <Skeleton className="h-[34rem] rounded-xl" />
        </div>
        <Skeleton className="h-[44rem] rounded-xl" />
      </div>
    </main>
  );
}
