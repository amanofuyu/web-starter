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
    <div className={cn('rounded-lg border border-destructive/30 bg-destructive/5 p-6', className)} {...props}>
      <div className="flex gap-3">
        <AlertTriangle className="mt-0.5 size-5 text-destructive" />
        <div>
          <h2 className="font-semibold text-destructive">{title}</h2>
          <p className="mt-1 text-sm leading-6 text-muted-foreground">{description}</p>
        </div>
      </div>
    </div>
  )
}
