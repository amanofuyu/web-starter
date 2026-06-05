import { cn } from '@/lib/utils'

interface PageHeadingProps extends React.ComponentProps<'header'> {
  title: string
  description?: string
}

export function PageHeading({ title, description, className, children, ...props }: PageHeadingProps) {
  return (
    <header className={cn('grid gap-3', className)} {...props}>
      <div className="max-w-2xl">
        <h1 className="type-page-title">{title}</h1>
        {description ? <p className="type-body-muted mt-3">{description}</p> : null}
      </div>
      {children}
    </header>
  )
}
