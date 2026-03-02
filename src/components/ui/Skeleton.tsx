import { cn } from "@/lib/utils"

interface SkeletonProps {
  className?: string
}

export default function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      className={cn(
        "animate-pulse rounded-xl bg-cream-200",
        className
      )}
    />
  )
}

export function ProductCardSkeleton() {
  return (
    <div className="rounded-2xl bg-white shadow-warm p-3 space-y-3">
      <Skeleton className="w-full aspect-square rounded-xl" />
      <Skeleton className="h-5 w-3/4" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-1/2" />
      <div className="flex justify-between items-center pt-2">
        <Skeleton className="h-6 w-20" />
        <Skeleton className="h-10 w-28 rounded-xl" />
      </div>
    </div>
  )
}

export function HeroSkeleton() {
  return (
    <div className="w-full h-[480px] bg-espresso-900 flex items-center justify-center">
      <div className="animate-pulse flex flex-col items-center gap-4">
        <Skeleton className="w-48 h-48 rounded-full bg-espresso-700" />
        <Skeleton className="w-64 h-8 bg-espresso-700" />
        <Skeleton className="w-48 h-6 bg-espresso-700" />
      </div>
    </div>
  )
}
