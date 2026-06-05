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
    <div className={cn('glass-inset flex min-h-40 flex-col items-center justify-center border-dashed p-[var(--space-8)] text-center', className)} {...props}>
      <Inbox className="icon-empty mb-3 text-muted-foreground" />
      <h2 className="type-card-title">{title}</h2>
      <p className="type-body-sm mt-2 max-w-sm text-muted-foreground">{description}</p>
    </div>
  )
}
