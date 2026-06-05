'use client'

import { useEffect } from 'react'

import { AppButton } from '@/components/common/app-button'
import { ErrorState } from '@/components/common/error-state'
import { PageContainer } from '@/components/common/page-container'

export default function Error({ error, reset }: { error: Error & { digest?: string }, reset: () => void }) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <PageContainer className="section-y-compact">
      <ErrorState />
      <AppButton className="mt-6" onClick={reset}>重试</AppButton>
    </PageContainer>
  )
}
