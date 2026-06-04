import { ArrowRight, CheckCircle2, Layers3, Sparkles } from 'lucide-react'
import Link from 'next/link'

import { AppButton } from '@/components/common/app-button'
import { PageContainer } from '@/components/common/page-container'
import { Badge } from '@/components/ui/badge'
import { getProducts } from '@/server/queries/products'

const accentClass = {
  teal: 'glass-accent-blue',
  coral: 'glass-accent-coral',
  violet: 'glass-accent-indigo',
  lemon: 'glass-accent-mist',
}

export default async function HomePage() {
  const products = await getProducts()

  return (
    <div className="overflow-hidden">
      <section className="diffuse-field relative border-b">
        <div className="absolute inset-0 -z-10 colorway-grid opacity-45" />
        <PageContainer className="section-y grid min-h-[calc(100svh-11rem)] items-center gap-10 lg:grid-cols-[1fr_0.92fr]">
          <div className="max-w-2xl">
            <h1 className="type-display">
              开箱即用的 C 端 Next.js 模板
            </h1>
            <p className="type-body-muted mt-6 max-w-xl">
              Colorway Starter 把 App Router、Server Components、shadcn/ui、测试、Docker 和中文维护规则放进同一个清晰模板。
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <AppButton asChild size="lg">
                <Link href="/products/canvas-kit">
                  查看商品
                  <ArrowRight />
                </Link>
              </AppButton>
              <AppButton asChild size="lg" variant="outline">
                <Link href="/profile">打开资料页</Link>
              </AppButton>
            </div>
            <div className="type-body-sm mt-8 grid gap-3 text-muted-foreground sm:grid-cols-3">
              {['Server Components 优先', 'mock 只做数据源', 'clone 后可快速替换'].map(item => (
                <div className="flex items-center gap-2" key={item}>
                  <CheckCircle2 className="icon-control text-primary" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="glass-hero relative grid gap-4 p-[var(--space-5)]">
              <div className="glass-inset flex items-center justify-between p-[var(--space-3)]">
                <div>
                  <p className="type-card-title">模板预览</p>
                  <p className="type-caption text-muted-foreground">页面数据来自 server/queries</p>
                </div>
                <Badge variant="secondary">RSC</Badge>
              </div>
              {products.map(product => (
                <Link className={`glass-inset motion-surface p-[var(--space-4)] text-foreground hover:-translate-y-0.5 ${accentClass[product.accent]}`} href={`/products/${product.id}`} key={product.id}>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h2 className="type-card-title">{product.name}</h2>
                      <p className="type-body-sm mt-1 opacity-80">{product.summary}</p>
                    </div>
                    <span className="type-card-title">{product.price}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </PageContainer>
      </section>

      <section className="section-y bg-background">
        <PageContainer className="grid gap-6 md:grid-cols-3">
          {[
            { icon: Layers3, title: '稳定目录边界', text: '页面、mock、server query、common UI 各有职责。' },
            { icon: Sparkles, title: '小范围动效', text: 'motion 只在客户端交互组件中使用。' },
            { icon: CheckCircle2, title: '验收脚本完整', text: 'lint、typecheck、unit、build、E2E、Docker 都有入口。' },
          ].map(item => (
            <div className="glass-panel p-[var(--space-5)]" key={item.title}>
              <item.icon className="icon-section text-primary" />
              <h2 className="type-section-title mt-4">{item.title}</h2>
              <p className="type-body-sm mt-3 text-muted-foreground">{item.text}</p>
            </div>
          ))}
        </PageContainer>
      </section>
    </div>
  )
}
