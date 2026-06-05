import { PageContainer } from '@/components/common/page-container'

export function AppFooter() {
  return (
    <footer className="glass-subtle border-x-0 border-b-0">
      <PageContainer className="type-body-sm flex flex-col gap-3 py-8 text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>Colorway Starter 是可 clone 后改造的 C 端 Next.js 模板。</p>
        <p>Server Components 优先，交互边界最小化。</p>
      </PageContainer>
    </footer>
  )
}
