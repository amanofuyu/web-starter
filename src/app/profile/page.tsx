import type { Metadata } from 'next'
import { CalendarDays, Mail, ShieldCheck } from 'lucide-react'

import { EmptyState } from '@/components/common/empty-state'
import { PageContainer } from '@/components/common/page-container'
import { PageHeading } from '@/components/common/page-heading'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { RecommendationsPanel } from '@/features/profile/recommendations-panel'
import { getCurrentUserProfile } from '@/server/queries/user'

export const metadata: Metadata = {
  title: '资料',
}

export default async function ProfilePage() {
  const user = await getCurrentUserProfile()

  return (
    <section className="diffuse-field min-h-[calc(100svh-4rem)] border-b">
      <PageContainer className="section-y-compact">
        <PageHeading
          description="这个页面展示看起来像登录后的用户资料，但 v1 不绑定真实 auth provider。用户私有数据默认动态读取。"
          title="用户资料示例"
        />

        <div className="mt-8 grid items-start gap-6 lg:grid-cols-[0.9fr_1fr]">
          <Card className="self-start">
            <CardHeader>
              <div className="flex items-center gap-4">
                <Avatar className="size-12">
                  <AvatarFallback className="bg-primary text-primary-foreground">林</AvatarFallback>
                </Avatar>
                <div>
                  <CardTitle>{user.name}</CardTitle>
                  <p className="type-body-sm mt-1 text-muted-foreground">{user.plan}</p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="type-body-sm grid gap-4">
              <div className="flex items-center gap-3">
                <Mail className="icon-control text-muted-foreground" />
                {user.email}
              </div>
              <div className="flex items-center gap-3">
                <CalendarDays className="icon-control text-muted-foreground" />
                加入时间：
                {user.joinedAt}
              </div>
              <div className="flex flex-wrap gap-2">
                {user.preferences.map(item => <Badge key={item} variant="secondary">{item}</Badge>)}
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ShieldCheck className="icon-control text-primary" />
                  状态模式
                </CardTitle>
              </CardHeader>
              <CardContent>
                <EmptyState
                  description="这里预留给真实项目的订单、收藏或通知数据。"
                  title="暂无会员动态"
                />
              </CardContent>
            </Card>
            <RecommendationsPanel />
          </div>
        </div>
      </PageContainer>
    </section>
  )
}
