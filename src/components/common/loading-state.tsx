import { Skeleton } from '@/components/ui/skeleton'
import { cn } from '@/lib/utils'

export function LoadingState({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div className={cn('surface-panel grid gap-4 p-[var(--space-6)]', className)} {...props}>
      <Skeleton className="h-7 w-56" />
      <Skeleton className="h-4 w-full max-w-xl" />
      <Skeleton className="h-28 w-full" />
    </div>
  )
}
