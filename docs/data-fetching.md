# 数据获取说明

本文档只说明数据读取和 API 工具边界。Next.js 缓存细则见 `NEXTJS_AI_CONSTRAINTS.md`。

## 默认规则

首屏、SEO 和页面级数据默认在 Server Component 中读取。页面只调用 `src/server/queries/*`，不直接读取 mock 数据，也不散落裸 `fetch`。

```text
首屏需要的数据 -> Server Component / src/server/queries
用户交互后变化的数据 -> TanStack Query
```

## Query 层

`src/server/queries/*` 是页面级服务端数据读取入口。真实项目可以在这里接数据库、后端接口或 CMS。

规则：

- Client Component 不得导入 query 文件。
- 用户私有数据默认动态读取，不做公共缓存。
- 公开商品、文章、营销内容可以考虑静态缓存或 `revalidate`，但必须说明缓存语义。
- 修改缓存、SSR、SSG、ISR 行为时，变更报告必须写清影响。

## Mock 数据

`src/lib/mocks/products.ts` 和 `src/lib/mocks/user.ts` 只代表数据源。页面不得直接导入 mock 文件。

替换真实数据源时，优先保持 query 函数签名稳定，让页面层少改或不改。

## TanStack Query

TanStack Query 只用于客户端交互数据，例如：

- 用户触发刷新。
- 弹窗、抽屉或局部面板内的数据。
- 轮询、乐观更新、无限滚动。
- mutation 后的局部 refetch。

不要把首屏、SEO 或服务端可直接读取的数据无理由搬到客户端查询。

## Fetch 工具

`src/server/api/fetcher.ts` 提供服务端 JSON fetch 层，支持：

- base URL。
- JSON 请求和响应。
- 统一 `ApiError`。
- 可选 Zod schema 校验。

不要把它扩展成大型 API 框架。
