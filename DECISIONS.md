# 架构决策记录

## 2026-06-04：依赖版本与安装方式

安装前通过官方文档和 npm registry 查询版本。核心版本如下：

- Node.js：24 LTS，项目用 `.nvmrc` 固定为 `24`。
- pnpm：registry 最新为 `11.5.1`，使用 `packageManager` 和 `corepack pnpm@11.5.1` 固定。
- Next.js：`16.2.7`。
- React / React DOM：`19.2.7`。
- Tailwind CSS：`4.3.0`，使用 `@tailwindcss/postcss`。
- shadcn/ui CLI：`4.10.0`，组件源码 vendored 到 `src/components/ui`。
- @antfu/eslint-config：`9.0.0`。
- TanStack Query：`5.101.0`。
- React Hook Form：`7.77.0`。
- Zod：`4.4.3`。
- Vitest：`4.1.8`。
- Playwright：`1.60.0`。
- motion：`12.40.0`。

`pnpm-workspace.yaml` 启用 `minimumReleaseAge: 1440` 和 `minimumReleaseAgeStrict: true`。因此 `@eslint-react/eslint-plugin` 使用已过成熟期的 `5.8.10`，而不是当天刚发布的 `5.8.11`。

2026-06-08 维护更新：执行前通过 npm registry / `pnpm outdated` 查询最新版本，并遵守 `minimumReleaseAge` 成熟期限制。已升级 `@radix-ui/react-avatar` 到 `1.1.12`、`@radix-ui/react-dialog` 到 `1.1.16`、`@radix-ui/react-dropdown-menu` 到 `2.1.17`、`@radix-ui/react-label` 到 `2.1.9`、`@radix-ui/react-separator` 到 `1.1.9`、`@radix-ui/react-slot` 到 `1.2.5`、`@types/node` 到 `25.9.2`、`@types/react` 到 `19.2.17`。`@eslint-react/eslint-plugin` 的 registry latest 为 `5.8.16`，但未通过成熟期限制，因此升级到已成熟的 `5.8.13`。`lucide-react` latest 为 `1.17.0`，属于大版本升级，本次不纳入，需另开任务评估兼容性。

## 2026-06-04：选择 Next.js App Router

项目定位是 C 端 starter，需要首屏和 SEO 友好。App Router 与 Server Components 能让页面级数据默认在服务端读取，减少客户端 bundle 和缓存误用。

## 2026-06-04：使用 Docker standalone output

`next.config.ts` 启用 `output: 'standalone'`。Docker runtime 运行 `.next/standalone/server.js`，避免生产容器依赖完整源码和 dev 依赖。

## 2026-06-04：使用 shadcn/ui

shadcn/ui 以源码形式进入仓库，适合 Codex 阅读和局部维护。`src/components/ui` 不放业务逻辑；跨页面稳定行为放到 `src/components/common`。

## 2026-06-04：使用 Antfu ESLint，不默认加入 Prettier

`@antfu/eslint-config` 同时覆盖 lint 和风格规则，减少格式工具重复配置。shadcn vendored 源码区对 Fast Refresh 导出规则做局部关闭。

## 2026-06-04：限制 TanStack Query 使用范围

页面首屏和 SEO 数据通过 Server Components 获取。TanStack Query 只用于用户触发的客户端刷新、弹窗、轮询或乐观更新等交互场景。

## 2026-06-04：v1 不加入认证 provider

资料页只是“看起来像登录后”的示例。真实认证涉及 provider、权限和缓存隔离，必须在具体项目中单独确认。

## 2026-06-04：不构建 CLI

本仓库是单模板 starter，不做模板市场、多模板 monorepo 或生成器 CLI，降低维护面和选择成本。

## 2026-06-04：文档分层与 AI 边界检查

`AGENTS.md` 作为 AI 代理唯一入口，`NEXTJS_AI_CONSTRAINTS.md` 专注 Next.js 细则，`docs/codex-playbook.md` 作为执行手册，领域文档只保留各自细则。这样减少重复规则导致的冲突。

原始长规格不再保留为日常文档。仍有效的项目定位、技术栈、非目标、验证和安全要求已迁移到入口文档、README、领域文档和模板中。

新增 `pnpm check:boundaries`，用轻量脚本检查 Client Component、页面和 shadcn 源码区的关键导入边界，并接入 `pnpm verify` 和 CI。
