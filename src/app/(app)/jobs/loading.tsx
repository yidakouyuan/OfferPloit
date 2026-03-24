import { Skeleton } from "@/components/ui/skeleton";

export default function JobsLoading() {
  return (
    <main className="space-y-8 px-4 py-6 sm:px-6">
      <div className="space-y-3">
        <Skeleton className="h-4 w-28" />
        <Skeleton className="h-9 w-44" />
        <Skeleton className="h-4 w-[28rem]" />
      </div>

      <Skeleton className="h-40 rounded-xl" />

      <div className="grid gap-4 xl:grid-cols-5">
        {Array.from({ length: 5 }).map((_, index) => (
          <Skeleton key={index} className="h-[28rem] rounded-xl" />
        ))}
      </div>
    </main>
  );
}
