import { ArrowRight, CheckCircle2, Layers3, Sparkles } from 'lucide-react'
import Link from 'next/link'

import { AppButton } from '@/components/common/app-button'
import { PageContainer } from '@/components/common/page-container'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { getProducts } from '@/server/queries/products'

const accentClass = {
  teal: 'border-teal-200 bg-teal-50/60 text-teal-800 dark:border-teal-400/20 dark:bg-teal-950/20 dark:text-teal-200',
  coral: 'border-rose-200 bg-rose-50/70 text-rose-800 dark:border-rose-400/20 dark:bg-rose-950/20 dark:text-rose-200',
  violet: 'border-violet-200 bg-violet-50/70 text-violet-800 dark:border-violet-400/20 dark:bg-violet-950/20 dark:text-violet-200',
  lemon: 'border-yellow-200 bg-yellow-50/70 text-yellow-800 dark:border-yellow-400/20 dark:bg-yellow-950/20 dark:text-yellow-200',
}

export default async function HomePage() {
  const products = await getProducts()

  return (
    <div className="overflow-hidden">
      <section className="relative border-b">
        <div className="absolute inset-0 -z-10 colorway-grid opacity-55" />
        <PageContainer className="grid min-h-[calc(100svh-12rem)] items-center gap-10 py-14 lg:grid-cols-[1fr_0.9fr] lg:py-20">
          <div className="max-w-2xl">
            <h1 className="text-5xl font-semibold tracking-normal text-balance sm:text-6xl">
              开箱即用的 C 端 Next.js 模板
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-muted-foreground">
              Colorway Starter 把 App Router、Server Components、shadcn/ui、测试、Docker 和中文维护规则放进同一个清晰模板。
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <AppButton asChild size="lg">
                <Link href="/products/canvas-kit">
                  查看商品
                  <ArrowRight className="size-4" />
                </Link>
              </AppButton>
              <AppButton asChild size="lg" variant="outline">
                <Link href="/profile">打开资料页</Link>
              </AppButton>
            </div>
            <div className="mt-8 grid gap-3 text-sm text-muted-foreground sm:grid-cols-3">
              {['Server Components 优先', 'mock 只做数据源', 'clone 后可快速替换'].map(item => (
                <div className="flex items-center gap-2" key={item}>
                  <CheckCircle2 className="size-4 text-primary" />
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -top-8 right-6 h-20 w-20 rounded-lg bg-yellow-300/45 blur-xl" />
            <div className="absolute -bottom-10 left-4 h-24 w-24 rounded-lg bg-teal-300/35 blur-xl" />
            <div className="relative grid gap-4 rounded-lg border bg-background/85 p-4 shadow-xl backdrop-blur">
              <div className="flex items-center justify-between rounded-md bg-muted/60 p-3">
                <div>
                  <p className="text-sm font-semibold">模板预览</p>
                  <p className="text-xs text-muted-foreground">页面数据来自 server/queries</p>
                </div>
                <Badge variant="secondary">RSC</Badge>
              </div>
              {products.map(product => (
                <Link className={`rounded-md border p-4 transition hover:-translate-y-0.5 hover:shadow-sm ${accentClass[product.accent]}`} href={`/products/${product.id}`} key={product.id}>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h2 className="font-semibold">{product.name}</h2>
                      <p className="mt-1 text-sm opacity-80">{product.summary}</p>
                    </div>
                    <span className="text-sm font-semibold">{product.price}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </PageContainer>
      </section>

      <section className="bg-muted/30 py-16">
        <PageContainer className="grid gap-6 md:grid-cols-3">
          {[
            { icon: Layers3, title: '稳定目录边界', text: '页面、mock、server query、common UI 各有职责。' },
            { icon: Sparkles, title: '小范围动效', text: 'motion 只在客户端交互组件中使用。' },
            { icon: CheckCircle2, title: '验收脚本完整', text: 'lint、typecheck、unit、build、E2E、Docker 都有入口。' },
          ].map(item => (
            <Card className="rounded-lg" key={item.title}>
              <CardHeader>
                <item.icon className="size-5 text-primary" />
                <CardTitle className="text-lg">{item.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-sm leading-6 text-muted-foreground">{item.text}</CardContent>
            </Card>
          ))}
        </PageContainer>
      </section>
    </div>
  )
}
