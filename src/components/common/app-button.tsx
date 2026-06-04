import type { VariantProps } from 'class-variance-authority'

import type { buttonVariants } from '@/components/ui/button'
import * as React from 'react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

type AppButtonProps = React.ComponentProps<typeof Button> & VariantProps<typeof buttonVariants>

export function AppButton({ className, ...props }: AppButtonProps) {
  return <Button className={cn('rounded-md font-semibold', className)} {...props} />
}
