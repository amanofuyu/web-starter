import { LoadingState } from '@/components/common/loading-state'
import { PageContainer } from '@/components/common/page-container'

export default function Loading() {
  return (
    <section className="diffuse-field min-h-[calc(100svh-4rem)] border-b">
      <PageContainer className="section-y-compact">
        <LoadingState />
      </PageContainer>
    </section>
  )
}
