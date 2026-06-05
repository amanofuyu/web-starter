import type { Metadata } from 'next'
import { ArrowLeft, CheckCircle2 } from 'lucide-react'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { AppButton } from '@/components/common/app-button'
import { PageContainer } from '@/components/common/page-container'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { getProduct, getProducts } from '@/server/queries/products'

interface ProductPageProps {
  params: Promise<{ id: string }>
}

export async function generateStaticParams() {
  const products = await getProducts()
  return products.map(product => ({ id: product.id }))
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { id } = await params
  const product = await getProduct(id)

  if (!product) {
    return {
      title: '商品不存在',
    }
  }

  return {
    title: product.name,
    description: product.summary,
  }
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params
  const product = await getProduct(id)

  if (!product) {
    notFound()
  }

  return (
    <section className="diffuse-field min-h-[calc(100svh-4rem)] border-b">
      <PageContainer className="section-y-compact">
        <AppButton asChild size="sm" variant="ghost">
          <Link href="/">
            <ArrowLeft />
            返回首页
          </Link>
        </AppButton>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_0.72fr]">
          <div className="surface-panel accent-rail p-[var(--space-8)] pl-[calc(var(--space-8)+0.75rem)]">
            <Badge variant="secondary">公开商品数据</Badge>
            <h1 className="type-page-title mt-5">{product.name}</h1>
            <p className="type-body-muted mt-5 max-w-2xl">{product.description}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <AppButton>加入项目模板</AppButton>
              <AppButton variant="outline">查看接入说明</AppButton>
            </div>
          </div>

          <Card className="self-start">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>{product.name}</span>
                <span>{product.price}</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="grid gap-0">
              {product.features.map(feature => (
                <div className="type-body-sm feature-row flex items-start gap-3 first:border-t-0 first:pt-0" key={feature}>
                  <CheckCircle2 className="icon-control mt-0.5 text-primary" />
                  {feature}
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </PageContainer>
    </section>
  )
}
