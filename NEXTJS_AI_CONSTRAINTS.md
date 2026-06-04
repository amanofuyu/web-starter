# Next.js AI 主力开发约束文档

更新日期：2026-06-04

本文档用于约束 Codex、Lovable 或其他 AI 工具参与 Next.js 项目开发时的行为。目标不是追求最炫的 Next.js 用法，而是降低隐蔽问题、框架误用、缓存混乱和部署差异带来的维护成本。

## 1. 总原则

1. 默认使用 Next.js App Router，不使用 Pages Router 开发新功能。
2. 默认使用 Server Component，只有确实需要浏览器交互、浏览器 API、客户端状态或客户端事件时才使用 Client Component。
3. AI 不允许为了消除报错而随意添加或扩大 `use client` 范围。
4. 业务正确性优先于框架炫技。不要为了使用 RSC、Server Actions、Edge Runtime 等能力而引入额外复杂度。
5. 所有涉及时效性的信息，包括 Next.js、React、依赖版本、部署平台规则，都必须联网查询官方文档或可信来源后再决策。
6. 所有文档、注释、任务说明、提交说明优先使用中文。

## 2. 推荐技术基线

1. 使用 TypeScript。
2. 使用 App Router 的 `app/` 目录。
3. 样式方案优先使用项目既有方案；新项目默认可选 Tailwind CSS。
4. 表单校验优先使用 Zod 或项目既有 schema 工具。
5. 数据库、认证、支付等关键能力不得由 AI 自行选择供应商，除非任务明确要求。
6. 安装或升级依赖前，必须先联网查询最新版本和官方安装方式。

## 3. Server Component 与 Client Component

### 3.1 Server Component 默认规则

以下内容应默认放在 Server Component 或服务端函数中：

1. 数据读取。
2. 权限判断。
3. 服务端环境变量读取。
4. 调用数据库、后端 SDK、第三方私钥 API。
5. 页面级布局和静态内容渲染。

### 3.2 Client Component 使用条件

只有满足以下至少一个条件时，才允许添加 `use client`：

1. 使用 `useState`、`useEffect`、`useRef` 等客户端 Hook。
2. 需要绑定点击、输入、拖拽、快捷键等浏览器事件。
3. 需要访问 `window`、`document`、`localStorage`、`navigator` 等浏览器 API。
4. 使用只能在客户端运行的第三方组件。
5. 需要客户端即时交互状态，例如弹窗、菜单、筛选器、局部表单状态。

### 3.3 禁止行为

1. 禁止在页面根组件或大布局上无理由添加 `use client`。
2. 禁止把数据库访问、私钥 API、权限校验放进 Client Component。
3. 禁止把服务端组件整体包进客户端组件，只为解决一个小交互问题。
4. 禁止让 Client Component 直接依赖服务端专用模块。

## 4. 数据获取与缓存

### 4.1 数据获取入口

1. 页面级数据读取应通过统一的数据访问函数完成，不要在多个组件里散落裸 `fetch`。
2. 数据访问函数应放在清晰的服务端目录中，例如 `src/server/`、`src/lib/server/` 或项目既有位置。
3. 同一类资源应有统一封装，例如 `getCurrentUser()`、`getProjectById()`、`listOrders()`。

### 4.2 缓存必须显式说明

每个页面或数据函数必须能回答以下问题：

1. 数据是否允许静态缓存。
2. 是否需要每次请求实时读取。
3. 是否允许按时间重新验证。
4. 用户相关数据是否可能被错误缓存给其他用户。

默认规则：

1. 用户私有数据使用动态读取，不做公共静态缓存。
2. 管理后台、用户中心、订单、权限、账单等页面默认使用实时或用户隔离的数据读取。
3. 营销页、公开文章、公开商品列表可以考虑 `revalidate`。
4. 不允许 AI 在不了解业务实时性要求时随意添加缓存优化。

### 4.3 缓存相关改动要求

AI 修改以下内容时，必须在变更说明中明确说明影响：

1. `fetch` 的 `cache` 或 `next.revalidate`。
2. `dynamic`、`revalidate`、`fetchCache` 等 route segment 配置。
3. ISR、SSG、SSR 行为。
4. 登录态、权限态、用户数据相关读取逻辑。

## 5. Server Actions 与 API Routes

### 5.1 默认选择

1. 简单表单提交、轻量 mutation 可以使用 Server Actions。
2. 复杂业务流程、第三方回调、移动端或外部系统调用，应优先使用 `route.ts` API。
3. 需要清晰 HTTP 语义、状态码、鉴权中间层、日志和审计时，应优先使用 API Route。

### 5.2 Server Actions 约束

1. Server Actions 只处理 mutation，不承载复杂业务编排。
2. Server Actions 内必须做服务端校验和权限检查。
3. 不允许信任客户端传入的用户 ID、角色、价格、权限字段。
4. 错误返回格式应统一，不要在组件中临时拼接多个错误形态。

### 5.3 API Route 约束

1. API Route 必须校验请求参数。
2. API Route 必须在服务端检查权限。
3. 对外部回调接口必须校验签名或来源。
4. API Route 不得泄露内部错误堆栈给客户端。

## 6. 认证、权限与安全

1. 权限判断必须发生在服务端。
2. Client Component 中的权限判断只能用于控制展示，不可作为真正保护。
3. 所有用户输入必须经过 schema 校验。
4. 服务端环境变量不得通过 props、JSON、客户端 bundle 泄露。
5. 只有以 `NEXT_PUBLIC_` 开头的环境变量才能被客户端读取。
6. 金额、角色、配额、资源归属等关键字段必须在服务端重新计算或校验。
7. 上传文件必须校验类型、大小、权限和存储路径。
8. AI 不得自行添加绕过鉴权的调试入口。

## 7. Middleware 与 Runtime

1. Middleware 只处理轻量逻辑，例如基础重定向、国际化路由、简单访问控制。
2. 禁止在 Middleware 中放复杂业务逻辑、数据库重查询或大量第三方 SDK 调用。
3. 使用 Edge Runtime 前必须确认依赖支持 Edge 环境。
4. 不要假设本地 Node.js 行为等同于 Vercel、Docker 或 Edge 部署行为。

## 8. 状态管理

1. 服务端可得的数据，不要无理由复制到全局客户端状态。
2. URL 可表达的筛选、分页、排序状态，优先放在 search params。
3. 局部 UI 状态使用组件内状态。
4. 跨页面共享状态必须有明确理由。
5. 引入 Zustand、Redux、Jotai 等状态库前必须说明必要性。

## 9. UI 与组件

1. 组件拆分以业务可读性为主，不要为了“复用”制造抽象。
2. Server Component 可以组合 Client Component，但 Client Component 不应无理由包裹大面积 Server UI。
3. 交互组件应尽量小，减少客户端 bundle。
4. 按钮、输入、表格、弹窗等基础组件优先使用项目既有组件库。
5. 新增 UI 必须考虑移动端和桌面端基本布局。
6. 不允许产生文字溢出、按钮文字遮挡、布局重叠等明显视觉问题。

## 10. 目录建议

新项目可参考以下结构，已有项目以既有结构为准：

```text
app/
  (public)/
  (dashboard)/
  api/
src/
  components/
  components/ui/
  lib/
  lib/server/
  server/
  server/db/
  server/auth/
  server/actions/
  server/queries/
  schemas/
  types/
```

约束：

1. `src/server/` 和 `src/lib/server/` 中的模块不得被 Client Component 导入。
2. schema 放在可被服务端和客户端共享的位置，但不得夹带服务端私有逻辑。
3. 页面组件不应堆积复杂业务逻辑，复杂逻辑应下沉到 query、action、service 或 schema。

## 11. AI 开发流程

AI 每次实现功能时必须遵守以下流程：

1. 先阅读相关目录、配置、已有组件和数据访问模式。
2. 再给出简短实现思路；如果任务很小，可以直接实现。
3. 修改前说明要改哪些文件。
4. 实现时优先沿用项目既有模式。
5. 实现后运行类型检查、lint、测试或构建中至少一种验证命令。
6. 如果验证失败，必须说明失败原因和后续处理。
7. 不得声称“已完成”或“已修复”，除非已经用命令验证过。

## 12. 必跑验证

具体命令以项目脚本为准。运行 Node 相关命令前必须先加载 nvm：

```bash
export NVM_DIR="$HOME/.nvm" && . "$NVM_DIR/nvm.sh"
```

优先验证顺序：

1. `npm run typecheck` 或项目等价命令。
2. `npm run lint`。
3. `npm test`。
4. `npm run build`。
5. 关键页面的 Playwright 或浏览器截图验证。

如果项目使用 pnpm、yarn 或 bun，应遵守项目 lockfile 和既有包管理器。

## 13. 禁止清单

AI 不允许做以下事情：

1. 为了快速修错，把整个页面、layout 或根组件改成 Client Component。
2. 在客户端读取服务端密钥。
3. 在不了解缓存语义时添加缓存优化。
4. 在 Middleware 中堆复杂业务逻辑。
5. 用客户端判断替代服务端权限校验。
6. 自行引入大型状态库、认证库、数据库 ORM 或 UI 框架。
7. 无说明地修改部署配置、环境变量、缓存策略或鉴权逻辑。
8. 为了让测试通过而删除测试、降低断言或绕过类型检查。
9. 在没有用户要求的情况下大规模重构。
10. 用过时教程替代官方文档。

## 14. 需要人工确认的决策

以下事项必须先让负责人确认：

1. 认证方案。
2. 数据库和 ORM。
3. 支付、短信、邮件、对象存储等第三方服务。
4. 部署平台和运行时。
5. 是否启用 Edge Runtime。
6. 是否使用 Server Actions 承载核心业务写入。
7. 是否引入全局状态管理库。
8. 是否修改缓存策略影响用户可见数据。
9. 是否迁移框架、目录结构或包管理器。

## 15. 给 AI 的默认口令

在 Next.js 项目中执行任务时，默认遵守以下口令：

```text
请优先使用 App Router 和 Server Component。只有明确需要客户端交互时才添加 use client，并把 Client Component 控制在最小范围。所有权限、数据读取、mutation 校验必须在服务端完成。涉及缓存、认证、环境变量、部署和依赖版本时，先查官方资料或项目现有约定，再修改代码。修改后必须运行类型检查、lint、测试或构建，并说明验证结果。
```
