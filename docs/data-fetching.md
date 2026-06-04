# 数据获取说明

## 默认规则

首屏、SEO 和页面级数据默认在 Server Component 中读取。页面只调用 `src/server/queries/*`，不直接读取 mock 数据，也不散落裸 `fetch`。

```text
首屏需要的数据 -> Server Component / src/server/queries
用户交互后变化的数据 -> TanStack Query
```

## Mock 数据

`src/lib/mocks/products.ts` 和 `src/lib/mocks/user.ts` 只代表数据源。真实项目可以把这里替换为数据库、后端接口或 CMS，但页面仍应通过 query 层读取。

## 缓存语义

- 公开商品数据可以静态或 revalidate，但必须显式记录。
- 用户私有数据默认动态读取，不做公共缓存。
- 修改 `cache`、`revalidate`、`dynamic`、`fetchCache`、ISR、SSG 或 SSR 行为时，需要在变更说明中写清影响。

## Fetch 工具

`src/lib/api/fetcher.ts` 提供小型 JSON fetch 层，支持：

- base URL。
- JSON 请求和响应。
- 统一 `ApiError`。
- 可选 Zod schema 校验。

不要把它扩展成大型 API 框架。
