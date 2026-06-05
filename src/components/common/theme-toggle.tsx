'use client'

import { Moon, Sun } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { useTheme } from '@/providers/theme-provider'

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  const nextTheme = resolvedTheme === 'dark' ? 'light' : 'dark'

  return (
    <Button
      aria-label="切换主题"
      onClick={() => setTheme(nextTheme)}
      size="icon"
      type="button"
      variant="ghost"
    >
      <Sun className="icon-control motion-control scale-100 rotate-0 dark:scale-0 dark:-rotate-90" />
      <Moon className="icon-control motion-control absolute scale-0 rotate-90 dark:scale-100 dark:rotate-0" />
    </Button>
  )
}
