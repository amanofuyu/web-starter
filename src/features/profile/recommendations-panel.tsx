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
    <Card className="overflow-hidden border-violet-200/70 bg-violet-50/40 dark:border-violet-400/20 dark:bg-violet-950/20">
      <CardHeader className="flex flex-row items-center justify-between gap-3">
        <div>
          <CardTitle className="flex items-center gap-2 text-base">
            <Sparkles className="size-4 text-violet-500" />
            客户端推荐面板
          </CardTitle>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">用户触发后再请求，展示 TanStack Query 的边界。</p>
        </div>
        <AppButton disabled={isFetching} onClick={() => refetch()} size="sm" type="button" variant="outline">
          <RefreshCcw className={isFetching ? 'size-4 animate-spin' : 'size-4'} />
          刷新推荐
        </AppButton>
      </CardHeader>
      <CardContent>
        <div className="grid gap-3">
          {(data?.items ?? []).map((item, index) => (
            <motion.div
              animate={{ opacity: 1, y: 0 }}
              className="rounded-md border bg-background/80 p-3"
              initial={{ opacity: 0, y: 8 }}
              key={item.id}
              transition={{ delay: index * 0.05 }}
            >
              <div className="font-medium">{item.title}</div>
              <p className="mt-1 text-sm text-muted-foreground">{item.reason}</p>
            </motion.div>
          ))}
          {!data ? <p className="text-sm text-muted-foreground">点击按钮后加载局部数据，首屏资料仍由服务端渲染。</p> : null}
        </div>
      </CardContent>
    </Card>
  )
}
