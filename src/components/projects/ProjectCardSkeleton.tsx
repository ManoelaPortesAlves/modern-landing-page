import { Skeleton } from "@/components/ui/Skeleton";

export function ProjectCardSkeleton() {
  return (
    <div className="bg-neutral-900 rounded-xl overflow-hidden">

      <Skeleton className="h-60 w-full" />

      <div className="p-6 space-y-3">

        <Skeleton className="h-6 w-1/2" />

        <Skeleton className="h-4 w-full" />

        <Skeleton className="h-4 w-3/4" />

      </div>

    </div>
  );
}