import { PageContainer } from '@/components/common/page-container'

export function AppFooter() {
  return (
    <footer className="border-t bg-secondary/70">
      <PageContainer className="type-body-sm flex flex-col gap-3 py-8 text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>Colorway Starter 是可 clone 后改造的 C 端 Next.js 前端底座。</p>
        <p>默认轻量，边界清晰，验证路径固定。</p>
      </PageContainer>
    </footer>
  )
}
