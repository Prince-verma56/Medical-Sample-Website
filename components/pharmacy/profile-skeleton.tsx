import { Skeleton } from "@/components/ui/skeleton";

export function ProfileSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading pharmacy information" className="mx-auto grid max-w-5xl gap-4 px-4 py-8 sm:px-6">
      <Skeleton className="h-44 rounded-2xl" />
      <div className="grid gap-4 sm:grid-cols-2"><Skeleton className="h-40 rounded-2xl" /><Skeleton className="h-40 rounded-2xl" /></div>
      <Skeleton className="h-96 rounded-2xl" />
    </div>
  );
}
