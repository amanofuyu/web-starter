import type { VariantProps } from 'class-variance-authority'

import type { buttonVariants } from '@/components/ui/button'
import * as React from 'react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

type AppButtonProps = React.ComponentProps<typeof Button> & VariantProps<typeof buttonVariants>

export function AppButton({ className, variant, ...props }: AppButtonProps) {
  const isPrimary = !variant || variant === 'default' || variant === 'destructive'

  return (
    <Button
      className={cn(
        'type-control motion-control',
        isPrimary ? 'rounded-[var(--radius-pill)] shadow-[var(--shadow-glass-sm)]' : 'rounded-[var(--radius-control)] shadow-none',
        className,
      )}
      variant={variant}
      {...props}
    />
  )
}
