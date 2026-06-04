import { cn } from '@/lib/utils'

interface PageHeadingProps extends React.ComponentProps<'header'> {
  title: string
  description?: string
}

export function PageHeading({ title, description, className, children, ...props }: PageHeadingProps) {
  return (
    <header className={cn('grid gap-3', className)} {...props}>
      <div className="max-w-2xl">
        <h1 className="text-3xl font-semibold tracking-normal text-balance sm:text-4xl">{title}</h1>
        {description ? <p className="mt-3 text-base leading-7 text-muted-foreground">{description}</p> : null}
      </div>
      {children}
    </header>
  )
}
