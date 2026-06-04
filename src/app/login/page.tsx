import type { Metadata } from 'next'
import Link from 'next/link'

import { PageContainer } from '@/components/common/page-container'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { LoginForm } from '@/features/login/login-form'

export const metadata: Metadata = {
  title: '登录',
}

export default function LoginPage() {
  return (
    <PageContainer className="grid min-h-[calc(100svh-8rem)] items-center py-12">
      <div className="mx-auto grid w-full max-w-4xl gap-8 lg:grid-cols-[0.9fr_1fr]">
        <div className="rounded-lg border bg-teal-50/60 p-8 dark:bg-teal-950/20">
          <h1 className="text-3xl font-semibold tracking-normal">登录页入口</h1>
          <p className="mt-4 leading-7 text-muted-foreground">
            这里只演示 React Hook Form + Zod 的客户端边界，不接入真实认证。clone 后请先选择认证方案，再把提交逻辑移到服务端安全边界。
          </p>
          <Link className="mt-6 inline-block text-sm font-medium text-primary hover:underline" href="/">
            返回首页
          </Link>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>模拟登录</CardTitle>
          </CardHeader>
          <CardContent>
            <LoginForm />
          </CardContent>
        </Card>
      </div>
    </PageContainer>
  )
}
