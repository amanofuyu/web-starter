# Next.js AI 开发约束

更新日期：2026-06-04

本文档只记录 Next.js、React Server Components、数据缓存、API Route 和安全边界相关规则。通用代理行为、环境命令和完成汇报要求见 `AGENTS.md`。

## 总原则

1. 默认使用 Next.js App Router，不使用 Pages Router 开发新功能。
2. 默认使用 Server Component。
3. 只有确实需要浏览器交互、浏览器 API、客户端状态、客户端事件、客户端查询或第三方客户端组件时，才使用 Client Component。
4. 不允许为了消除报错而随意添加或扩大 `"use client"` 范围。
5. 业务正确性优先于框架炫技。不要为了展示 RSC、Server Actions 或 Edge Runtime 而引入额外复杂度。
6. 数据库、认证、支付等关键能力不得由 AI 自行选择供应商，除非任务明确要求。

## Server Component 与 Client Component

Server Component 默认承载：

- 页面级布局。
- 首屏和 SEO 数据读取。
- 权限判断。
- 服务端环境变量读取。
- 数据库、后端 SDK、第三方私钥 API 调用。

Client Component 只在以下场景使用：

- `useState`、`useEffect`、`useRef` 等客户端 Hook。
- 点击、输入、拖拽、快捷键等浏览器事件。
- `window`、`document`、`localStorage`、`navigator` 等浏览器 API。
- TanStack Query hook。
- 表单状态、弹窗、菜单、主题切换和局部 UI 状态。
- 只能在客户端运行的第三方组件。

禁止：

- 在页面根组件或大布局上无理由添加 `"use client"`。
- 把数据库访问、私钥 API、权限校验放进 Client Component。
- 把服务端组件整体包进客户端组件，只为解决一个小交互。
- 让 Client Component 直接或间接导入 `src/server/*`。

## 数据获取与缓存

页面级数据读取应通过统一服务端入口完成。本仓库默认使用：

```text
首屏需要的数据 -> Server Component / src/server/queries
用户交互后变化的数据 -> TanStack Query
```

规则：

- 页面不直接导入 `src/lib/mocks/*`。
- 页面不散落裸 `fetch`。
- 用户私有数据默认动态读取，不做公共静态缓存。
- 营销页、公开文章、公开商品列表可以考虑静态缓存或 `revalidate`，但必须明确说明缓存语义。
- 不允许在不了解业务实时性时随意添加缓存优化。

修改以下内容时，变更说明必须写清影响：

- `fetch` 的 `cache` 或 `next.revalidate`。
- `dynamic`、`revalidate`、`fetchCache` 等 route segment 配置。
- ISR、SSG、SSR 行为。
- 登录态、权限态、用户数据相关读取逻辑。

## Server Actions 与 API Routes

默认选择：

- 简单表单提交、轻量 mutation 可以使用 Server Actions。
- 复杂业务流程、第三方回调、移动端或外部系统调用，优先使用 `route.ts` API Routes。
- 需要清晰 HTTP 语义、状态码、鉴权中间层、日志或审计时，优先使用 API Route。

Server Actions 约束：

- 只处理 mutation，不承载复杂业务编排。
- 必须做服务端校验和权限检查。
- 不允许信任客户端传入的用户 ID、角色、价格、权限字段。
- 错误返回格式应统一。

API Route 约束：

- 必须校验请求参数。
- 必须在服务端检查权限。
- 对外部回调接口必须校验签名或来源。
- 不得泄露内部错误堆栈给客户端。

## 认证、权限与安全

- 权限判断必须发生在服务端。
- Client Component 中的权限判断只能用于控制展示，不可作为真正保护。
- 所有用户输入必须经过 schema 校验。
- 服务端环境变量不得通过 props、JSON、客户端 bundle 泄露。
- 只有以 `NEXT_PUBLIC_` 开头的环境变量才能被客户端读取。
- 金额、角色、配额、资源归属等关键字段必须在服务端重新计算或校验。
- 上传文件必须校验类型、大小、权限和存储路径。
- 不得添加绕过鉴权的调试入口。

## Middleware 与 Runtime

- Middleware 只处理轻量逻辑，例如基础重定向、国际化路由、简单访问控制。
- 禁止在 Middleware 中放复杂业务逻辑、数据库重查询或大量第三方 SDK 调用。
- 使用 Edge Runtime 前必须确认依赖支持 Edge 环境。
- 不要假设本地 Node.js 行为等同于 Vercel、Docker 或 Edge 部署行为。

## 状态管理

- 服务端可得的数据，不要无理由复制到全局客户端状态。
- URL 可表达的筛选、分页、排序状态，优先放在 search params。
- 局部 UI 状态使用组件内状态。
- 跨页面共享状态必须有明确理由。
- 引入 Zustand、Redux、Jotai 等状态库前必须说明必要性并人工确认。

## UI 与组件

- 组件拆分以业务可读性为主，不要为了“复用”制造抽象。
- Server Component 可以组合小型 Client Component。
- Client Component 不应无理由包裹大面积 Server UI。
- 交互组件应尽量小，减少客户端 bundle。
- 按钮、输入、表格、弹窗等基础组件优先使用项目既有组件。
- 新增 UI 必须考虑移动端和桌面端基本布局。

## 禁止清单

- 为了快速修错，把整个页面、layout 或根组件改成 Client Component。
- 在客户端读取服务端密钥。
- 在不了解缓存语义时添加缓存优化。
- 在 Middleware 中堆复杂业务逻辑。
- 用客户端判断替代服务端权限校验。
- 自行引入大型状态库、认证库、数据库 ORM 或 UI 框架。
- 无说明地修改部署配置、环境变量、缓存策略或鉴权逻辑。
- 为了让测试通过而删除测试、降低断言或绕过类型检查。
- 在没有用户要求的情况下大规模重构。

## 默认口令

```text
请优先使用 App Router 和 Server Component。只有明确需要客户端交互时才添加 use client，并把 Client Component 控制在最小范围。所有权限、数据读取、mutation 校验必须在服务端完成。涉及缓存、认证、环境变量、部署和依赖版本时，先查官方资料或项目现有约定，再修改代码。修改后必须运行类型检查、lint、测试或构建，并说明验证结果。
```
