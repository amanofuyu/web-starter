import { ArrowRight, CheckCircle2, Code2, Database, Layers3, ShieldCheck, Terminal } from 'lucide-react'
import Link from 'next/link'

import { AppButton } from '@/components/common/app-button'
import { PageContainer } from '@/components/common/page-container'
import { Badge } from '@/components/ui/badge'
import { getProducts } from '@/server/queries/products'

const accentClass = {
  teal: 'stripe-product-cyan',
  coral: 'stripe-product-coral',
  violet: 'stripe-product-violet',
  lemon: 'stripe-product-amber',
}

const proofPoints = ['Server Components 优先', '不绑定后端供应商', 'clone 后快速替换']

const capabilityItems = [
  { icon: Layers3, title: 'RSC 首屏优先', text: '页面默认保持 Server Component，首屏内容和 SEO 数据不被客户端状态绑架。' },
  { icon: Database, title: '数据入口集中', text: '页面只读取 server/queries，mock 只是可替换数据源，不泄露到路由层。' },
  { icon: ShieldCheck, title: 'AI 边界检查', text: '客户端组件、服务端目录、环境变量和 API Route 都有固定审查入口。' },
  { icon: Terminal, title: '验证路径固定', text: 'verify、E2E、Docker smoke 形成 starter 的交付基线。' },
]

const stats = [
  { value: '0', label: '默认第三方服务' },
  { value: '4', label: '核心边界检查' },
  { value: '1', label: '统一验证命令' },
]

export default async function HomePage() {
  const products = await getProducts()

  return (
    <div className="overflow-hidden bg-background">
      <section className="stripe-hero relative">
        <div className="stripe-hero-gradient" />
        <div className="stripe-hero-grid" />
        <PageContainer className="grid min-h-[calc(100svh-4rem)] items-center gap-12 py-16 sm:py-[4.5rem] lg:grid-cols-[1fr_0.92fr] lg:py-24">
          <div className="relative z-10 max-w-2xl pt-3">
            <h1 className="type-display">
              为 C 端产品准备的 Next.js 前端底座
            </h1>
            <p className="type-body-muted mt-6 max-w-[38rem]">
              Colorway Starter 把 App Router、Server Components、shadcn/ui、测试和 Docker 收进一套清晰的工程界面。它像产品基础设施一样克制、可审查、可替换。
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <AppButton asChild size="lg">
                <Link href="/products/canvas-kit">
                  查看示例商品
                  <ArrowRight />
                </Link>
              </AppButton>
              <AppButton asChild size="lg" variant="outline">
                <Link href="/profile">打开用户门户</Link>
              </AppButton>
            </div>
            <div className="type-body-sm mt-9 grid gap-3 text-muted-foreground sm:grid-cols-3">
              {proofPoints.map(item => (
                <div className="flex items-center gap-2" key={item}>
                  <CheckCircle2 className="icon-control text-primary" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative z-10">
            <div className="stripe-workbench relative grid gap-4 p-[var(--space-5)]">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <p className="type-card-title text-white">Starter workbench</p>
                  <p className="type-caption text-slate-400">页面数据来自 server/queries</p>
                </div>
                <Badge className="border-white/10 bg-white/10 text-white hover:bg-white/10">RSC</Badge>
              </div>
              <div className="stripe-code-line">
                <Code2 className="icon-control text-cyan-300" />
                <span>await getProducts()</span>
              </div>
              {products.map(product => (
                <Link className={`motion-surface stripe-product-row ${accentClass[product.accent]}`} href={`/products/${product.id}`} key={product.id}>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h2 className="type-card-title text-white">{product.name}</h2>
                      <p className="type-body-sm mt-1 text-slate-400">{product.summary}</p>
                    </div>
                    <span className="type-card-title text-white">{product.price}</span>
                  </div>
                </Link>
              ))}
              <div className="type-caption flex items-center gap-2 rounded-[var(--radius-control)] bg-white/[0.06] p-3 text-slate-300">
                <CheckCircle2 className="icon-control text-emerald-300" />
                verify、E2E、Docker smoke 都有固定入口
              </div>
            </div>
          </div>
        </PageContainer>
      </section>

      <section className="section-y border-y bg-background">
        <PageContainer>
          <div className="grid gap-10 lg:grid-cols-[0.7fr_1fr]">
            <div className="max-w-xl">
              <p className="type-control text-primary">Flexible starter surfaces</p>
              <h2 className="type-page-title mt-3">从 landing 到轻量门户，边界先于功能堆叠</h2>
              <p className="type-body-muted mt-5">
                它不是后台模板市场，也不是隐式全栈框架。默认能力保持轻量，把后续认证、数据库、支付或分析接入留给显式 ADR。
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {capabilityItems.map(item => (
                <div className="stripe-capability motion-surface" key={item.title}>
                  <div className="grid size-10 place-items-center rounded-[var(--radius-control)] bg-primary-soft text-primary-soft-foreground">
                    <item.icon className="icon-section" />
                  </div>
                  <h3 className="type-section-title mt-5">{item.title}</h3>
                  <p className="type-body-sm mt-3 text-muted-foreground">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </PageContainer>
      </section>

      <section className="stripe-proof section-y">
        <PageContainer className="grid gap-10 lg:grid-cols-[1fr_0.82fr] lg:items-center">
          <div>
            <p className="type-control text-info">Reliable by default</p>
            <h2 className="type-page-title mt-3">把可验证性放进 starter 的第一天</h2>
            <p className="type-body-muted mt-5 max-w-2xl">
              每个入口都尽量短，每条边界都有文档和脚本托底。AI 修改时可以先读规则、再改局部、最后跑同一组验证。
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {stats.map(item => (
                <div className="stripe-stat" key={item.label}>
                  <p className="text-[2rem] font-[var(--weight-title)] leading-none text-foreground">{item.value}</p>
                  <p className="type-caption mt-2 text-muted-foreground">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="stripe-terminal">
            <div className="mb-5 flex items-center gap-2 text-slate-400">
              <span className="terminal-dot-red size-2.5 rounded-full" />
              <span className="terminal-dot-yellow size-2.5 rounded-full" />
              <span className="terminal-dot-green size-2.5 rounded-full" />
            </div>
            <pre className="type-body-sm overflow-x-auto text-slate-200">
              <code>
                {`corepack pnpm@11.5.1 verify
  check:boundaries  passed
  lint              passed
  typecheck         passed
  test              passed
  build             passed`}
              </code>
            </pre>
          </div>
        </PageContainer>
      </section>
    </div>
  )
}
