import { Skeleton } from "@/components/ui/skeleton";

export default function ReviewsLoading() {
  return (
    <main className="mx-auto max-w-6xl space-y-8 px-4 py-6 sm:px-6">
      <div className="space-y-3">
        <Skeleton className="h-4 w-28" />
        <Skeleton className="h-9 w-80" />
        <Skeleton className="h-4 w-[28rem]" />
      </div>
      <div className="mx-auto max-w-3xl space-y-6">
        <Skeleton className="h-[38rem] rounded-xl" />
      </div>
    </main>
  );
}
