import { AlertTriangle } from 'lucide-react'

import { cn } from '@/lib/utils'

interface ErrorStateProps extends React.ComponentProps<'div'> {
  title?: string
  description?: string
}

export function ErrorState({
  title = '页面遇到问题',
  description = '请稍后重试，或回到首页继续浏览。',
  className,
  ...props
}: ErrorStateProps) {
  return (
    <div className={cn('surface-panel border-error/30 bg-error-soft p-[var(--space-6)] text-error-soft-foreground shadow-none', className)} {...props}>
      <div className="flex gap-3">
        <AlertTriangle className="icon-section mt-0.5 text-error" />
        <div>
          <h2 className="type-card-title text-error">{title}</h2>
          <p className="type-body-sm mt-1 text-muted-foreground">{description}</p>
        </div>
      </div>
    </div>
  )
}
