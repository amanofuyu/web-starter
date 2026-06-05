import { ArrowRight, CheckCircle2, Layers3, ShieldCheck, Sparkles } from 'lucide-react'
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

const proofPoints = ['Server Components 优先', 'mock 只做数据源', 'clone 后可快速替换']

const workflowItems = [
  { icon: Layers3, title: '页面边界清楚', text: '页面、query、mock、common UI 各有职责，适合 AI 和人类共同审查。' },
  { icon: ShieldCheck, title: '安全默认值明确', text: 'Client Component、服务端环境变量、raw HTML 和 API Route 都有边界检查。' },
  { icon: Sparkles, title: '视觉可替换', text: 'Mesh 氛围层和少量玻璃浮层集中在 token 与通用组件中。' },
]

export default async function HomePage() {
  const products = await getProducts()

  return (
    <div className="overflow-hidden">
      <section className="diffuse-field relative border-b">
        <div className="absolute inset-0 -z-10 colorway-grid opacity-45" />
        <PageContainer className="grid min-h-[calc(100svh-4rem)] items-center gap-10 py-14 sm:py-16 lg:grid-cols-[1fr_0.88fr] lg:py-20">
          <div className="max-w-2xl pt-4">
            <h1 className="type-display">
              开箱即用的 C 端 Next.js 模板
            </h1>
            <p className="type-body-muted mt-6 max-w-xl">
              Colorway Starter 把 App Router、Server Components、shadcn/ui、测试、Docker 和中文维护规则收进一套可审查、可替换的产品前端底座。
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
              {proofPoints.map(item => (
                <div className="flex items-center gap-2" key={item}>
                  <CheckCircle2 className="icon-control text-primary" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="glass-float relative grid gap-4 p-[var(--space-5)]">
              <div className="glass-inset flex items-center justify-between p-[var(--space-3)]">
                <div>
                  <p className="type-card-title">模板工作台</p>
                  <p className="type-caption text-muted-foreground">页面数据来自 server/queries</p>
                </div>
                <Badge variant="secondary">RSC</Badge>
              </div>
              {products.map(product => (
                <Link className={`motion-surface rounded-[var(--radius-control)] border bg-card p-[var(--space-4)] text-foreground shadow-sm hover:-translate-y-0.5 hover:shadow-[var(--shadow-surface)] ${accentClass[product.accent]}`} href={`/products/${product.id}`} key={product.id}>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h2 className="type-card-title">{product.name}</h2>
                      <p className="type-body-sm mt-1 opacity-80">{product.summary}</p>
                    </div>
                    <span className="type-card-title">{product.price}</span>
                  </div>
                </Link>
              ))}
              <div className="type-caption flex items-center gap-2 text-muted-foreground">
                <CheckCircle2 className="icon-control text-success" />
                verify、E2E、Docker smoke 都有固定入口
              </div>
            </div>
          </div>
        </PageContainer>
      </section>

      <section className="section-y bg-background">
        <PageContainer>
          <div className="grid gap-8 lg:grid-cols-[0.72fr_1fr]">
            <div>
              <h2 className="type-page-title">保留 starter 的清晰边界</h2>
              <p className="type-body-muted mt-4">
                这套 UI 把品牌氛围放在背景层，把可读内容放在实体面板里。clone 后替换业务内容，不需要先拆掉一堆装饰组件。
              </p>
            </div>
            <div className="surface-panel grid gap-0 p-[var(--space-6)]">
              {workflowItems.map((item, index) => (
                <div className={`feature-row ${index === 0 ? 'border-t-0 pt-0' : ''}`} key={item.title}>
                  <div className="flex gap-4">
                    <div className="grid size-10 shrink-0 place-items-center rounded-[var(--radius-control)] bg-primary-soft text-primary-soft-foreground">
                      <item.icon className="icon-section" />
                    </div>
                    <div>
                      <h3 className="type-section-title">{item.title}</h3>
                      <p className="type-body-sm mt-2 text-muted-foreground">{item.text}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </PageContainer>
      </section>
    </div>
  )
}
