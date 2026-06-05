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
    <section className="diffuse-field min-h-[calc(100svh-4rem)] border-b">
      <PageContainer className="section-y-compact">
        <ErrorState />
        <AppButton className="mt-6" onClick={reset}>重试</AppButton>
      </PageContainer>
    </section>
  )
}
