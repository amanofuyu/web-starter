'use client'

import * as React from 'react'

type Theme = 'light' | 'dark' | 'system'

interface ThemeContextValue {
  resolvedTheme: 'light' | 'dark'
  setTheme: (theme: Theme) => void
  theme: Theme
}

const ThemeContext = React.createContext<ThemeContextValue | null>(null)

function resolveTheme(theme: Theme): 'light' | 'dark' {
  if (theme !== 'system') {
    return theme
  }

  if (typeof window === 'undefined') {
    return 'light'
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = React.useState<Theme>('light')
  const [resolvedTheme, setResolvedTheme] = React.useState<'light' | 'dark'>('light')

  React.useEffect(() => {
    const savedTheme = window.localStorage.getItem('colorway-theme') as Theme | null
    setThemeState(savedTheme ?? 'light')
  }, [])

  React.useEffect(() => {
    const nextResolvedTheme = resolveTheme(theme)
    setResolvedTheme(nextResolvedTheme)
    document.documentElement.classList.toggle('dark', nextResolvedTheme === 'dark')
    window.localStorage.setItem('colorway-theme', theme)
  }, [theme])

  const value = React.useMemo<ThemeContextValue>(() => ({
    resolvedTheme,
    setTheme: setThemeState,
    theme,
  }), [resolvedTheme, theme])

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = React.useContext(ThemeContext)

  if (!context) {
    throw new Error('useTheme 必须在 ThemeProvider 内使用')
  }

  return context
}
