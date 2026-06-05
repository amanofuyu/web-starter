import Link from 'next/link'

import { AppButton } from '@/components/common/app-button'
import { EmptyState } from '@/components/common/empty-state'
import { PageContainer } from '@/components/common/page-container'

export default function NotFound() {
  return (
    <section className="diffuse-field min-h-[calc(100svh-4rem)] border-b">
      <PageContainer className="section-y-compact">
        <EmptyState
          description="当前地址没有匹配到页面，可能是商品 ID 或路由已经变化。"
          title="页面不存在"
        />
        <AppButton asChild className="mt-6">
          <Link href="/">返回首页</Link>
        </AppButton>
      </PageContainer>
    </section>
  )
}
