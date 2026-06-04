import Link from 'next/link'

import { AppButton } from '@/components/common/app-button'
import { PageContainer } from '@/components/common/page-container'
import { ThemeToggle } from '@/components/common/theme-toggle'

const navItems = [
  { href: '/', label: '首页' },
  { href: '/products/canvas-kit', label: '商品' },
  { href: '/profile', label: '资料' },
  { href: '/login', label: '登录' },
]

export function AppHeader() {
  return (
    <header className="glass-subtle sticky top-0 z-40 border-x-0 border-t-0">
      <PageContainer className="grid gap-3 py-3 md:flex md:h-16 md:items-center md:justify-between md:gap-4 md:py-0">
        <div className="flex items-center justify-between gap-4">
          <Link className="type-card-title flex items-center gap-2" href="/">
            <span className="type-control grid size-8 place-items-center rounded-[var(--radius-control)] bg-primary text-primary-foreground">C</span>
            <span>Colorway Starter</span>
          </Link>
          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle />
          </div>
        </div>

        <nav className="hidden items-center gap-1 md:flex">
          {navItems.map(item => (
            <Link className="type-control motion-control rounded-[var(--radius-control)] px-3 py-2 text-muted-foreground hover:bg-accent hover:text-accent-foreground" href={item.href} key={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <ThemeToggle />
          <AppButton asChild className="hidden sm:inline-flex" size="sm">
            <Link href="/products/canvas-kit">查看商品</Link>
          </AppButton>
        </div>

        <nav className="flex gap-1 overflow-x-auto md:hidden">
          {navItems.map(item => (
            <Link className="type-control motion-control rounded-[var(--radius-control)] px-3 py-2 text-muted-foreground hover:bg-accent hover:text-accent-foreground" href={item.href} key={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
      </PageContainer>
    </header>
  )
}
