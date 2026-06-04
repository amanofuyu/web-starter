import type { Metadata } from 'next'

import { AppShell } from '@/components/common/app-shell'
import { Toaster } from '@/components/ui/sonner'
import { AppProviders } from '@/providers/app-providers'

import './globals.css'

export const metadata: Metadata = {
  title: {
    default: 'Colorway Starter',
    template: '%s | Colorway Starter',
  },
  description: '一个面向 C 端应用的 Next.js App Router starter。',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body>
        <AppProviders>
          <AppShell>{children}</AppShell>
          <Toaster />
        </AppProviders>
      </body>
    </html>
  )
}
