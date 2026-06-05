'use client'

import { useQuery } from '@tanstack/react-query'
import { RefreshCcw, Sparkles } from 'lucide-react'
import { motion } from 'motion/react'

import { AppButton } from '@/components/common/app-button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { recommendationsResponseSchema } from '@/lib/api/schemas'

async function fetchRecommendations() {
  const response = await fetch('/api/recommendations')
  const payload = await response.json()

  return recommendationsResponseSchema.parse(payload)
}

export function RecommendationsPanel() {
  const { data, isFetching, refetch } = useQuery({
    queryKey: ['recommendations'],
    queryFn: fetchRecommendations,
    enabled: false,
  })

  return (
    <Card className="overflow-hidden">
      <CardHeader className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="icon-control text-primary" />
            客户端推荐面板
          </CardTitle>
          <p className="type-body-sm mt-2 text-muted-foreground">用户触发后再请求，展示 TanStack Query 的边界。</p>
        </div>
        <AppButton disabled={isFetching} onClick={() => refetch()} size="sm" type="button" variant="outline">
          <RefreshCcw className={isFetching ? 'animate-spin' : undefined} />
          刷新推荐
        </AppButton>
      </CardHeader>
      <CardContent>
        <div className="grid gap-3">
          {(data?.items ?? []).map((item, index) => (
            <motion.div
              animate={{ opacity: 1, y: 0 }}
              className="rounded-[var(--radius-control)] border bg-background p-[var(--space-3)]"
              initial={{ opacity: 0, y: 8 }}
              key={item.id}
              transition={{ delay: index * 0.05, duration: 0.22, ease: [0.2, 0.8, 0.2, 1] }}
            >
              <div className="type-card-title">{item.title}</div>
              <p className="type-body-sm mt-1 text-muted-foreground">{item.reason}</p>
            </motion.div>
          ))}
          {!data ? <p className="type-body-sm text-muted-foreground">点击按钮后加载局部数据，首屏资料仍由服务端渲染。</p> : null}
        </div>
      </CardContent>
    </Card>
  )
}
