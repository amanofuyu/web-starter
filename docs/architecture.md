# 架构说明

本文档说明项目结构和扩展点。AI 工作入口见 `AGENTS.md`。

## 总览

Colorway Starter 使用 Next.js App Router。页面默认是 Server Component，客户端交互被隔离在小组件中。

```text
src/app               路由、页面、布局和 API Routes
src/components/ui     shadcn/ui 源码区
src/components/common 项目级 UI 包装
src/features          具体业务交互组件
src/lib/api           API 错误和 schema 工具
src/lib/mocks         mock 数据源
src/providers         客户端 provider
src/server/api        服务端 JSON fetch 工具
src/server/queries    页面级服务端读取入口
tests                 单元测试和 E2E 测试
```

## 数据流

公开商品数据从 `src/server/queries/products.ts` 读取，内部再调用 mock 数据源。用户资料从 `src/server/queries/user.ts` 读取，并显式使用动态隔离语义。

页面不直接导入 `src/lib/mocks/*`，这样 clone 后替换真实 API 或数据库时，页面结构不用大改。

## Server / Client 边界

- `src/app/page.tsx`、`profile/page.tsx`、`products/[id]/page.tsx` 默认服务端渲染。
- `src/features/login/login-form.tsx` 因为表单状态使用 `"use client"`。
- `src/features/profile/recommendations-panel.tsx` 因为 TanStack Query 和 motion 使用 `"use client"`。
- `src/providers/*` 是客户端 provider，但不承载页面级数据读取。

新增交互时，优先把交互部分拆成小 Client Component，周围页面和布局继续保持 Server Component。

## 扩展点

- 接真实商品接口：修改 `src/server/queries/products.ts`。
- 接真实用户系统：先确认认证方案，再替换 `src/server/queries/user.ts`。
- 扩展 UI：优先新增或复用 `src/components/common/*`。
- 增加 API Route：放在 `src/app/api/*/route.ts`，并用 Zod 校验输入。
- 调整环境变量：修改 `.env.example` 和 `src/lib/env.ts`，保持 server-only 与 `NEXT_PUBLIC_*` 边界。

更多常见任务位置见 `docs/repo-map.md`。
