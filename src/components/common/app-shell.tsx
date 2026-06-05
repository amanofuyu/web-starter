import { AppFooter } from '@/components/common/app-footer'
import { AppHeader } from '@/components/common/app-header'

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-svh flex-col bg-background">
      <AppHeader />
      <main className="flex-1">{children}</main>
      <AppFooter />
    </div>
  )
}
