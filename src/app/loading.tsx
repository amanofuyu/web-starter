import { LoadingState } from '@/components/common/loading-state'
import { PageContainer } from '@/components/common/page-container'

export default function Loading() {
  return (
    <PageContainer className="section-y-compact">
      <LoadingState />
    </PageContainer>
  )
}
