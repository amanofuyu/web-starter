import { Inbox } from 'lucide-react'

import { cn } from '@/lib/utils'

interface EmptyStateProps extends React.ComponentProps<'div'> {
  title?: string
  description?: string
}

export function EmptyState({
  title = '暂无内容',
  description = '这里会在接入真实数据后显示结果。',
  className,
  ...props
}: EmptyStateProps) {
  return (
    <div className={cn('flex min-h-40 flex-col items-center justify-center rounded-lg border border-dashed bg-muted/30 p-8 text-center', className)} {...props}>
      <Inbox className="mb-3 size-8 text-muted-foreground" />
      <h2 className="text-base font-semibold">{title}</h2>
      <p className="mt-2 max-w-sm text-sm leading-6 text-muted-foreground">{description}</p>
    </div>
  )
}
