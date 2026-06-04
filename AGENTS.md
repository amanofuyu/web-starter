# AGENTS.md

## 项目目的

Colorway Starter 是一个单仓库 GitHub Template 风格的 C 端 Next.js starter。目标是让人类容易审查，让 Codex 容易理解、修改、验证和扩展。

## 基础约束

- 运行 Node、pnpm、npm、npx、Playwright 或 Next.js 命令前，必须先执行：`export NVM_DIR="$HOME/.nvm" && . "$NVM_DIR/nvm.sh"`。
- 安装或升级依赖前，必须联网查询最新稳定版本和官方安装方式。
- 文档、注释、任务说明和提交说明默认使用中文。
- 默认使用 Next.js App Router 和 Server Components。
- 只有表单、主题切换、弹窗、菜单、客户端查询等明确交互才使用 Client Components。
- 不得为了消除报错扩大 `"use client"` 范围。

## 技术栈

- Next.js App Router、TypeScript、pnpm、Tailwind CSS v4。
- shadcn/ui、lucide-react、motion。
- `@antfu/eslint-config`，不默认引入 Prettier。
- TanStack Query 只用于客户端交互数据。
- React Hook Form + Zod。
- Vitest、Playwright、Docker standalone output。

## 目录规则

- `src/app` 放 App Router 页面和 API Routes。
- `src/components/ui` 是 shadcn/ui vendored 源码区，不放业务逻辑。
- `src/components/common` 放项目级稳定包装组件，业务页面优先使用这里的组件。
- `src/lib/mocks` 只放 mock 数据源。
- `src/server/queries` 是页面级服务端数据读取入口。
- Client Component 不得导入 `src/server/*`。

## 数据获取规则

- 首屏、SEO 和页面级数据默认通过 Server Component 和 `src/server/queries/*` 读取。
- 用户交互后才需要的数据可以使用 TanStack Query。
- 用户私有数据默认动态读取，避免公共缓存泄露。
- 修改 `cache`、`revalidate`、`dynamic`、`fetchCache`、ISR、SSG 或 SSR 行为时，必须在变更说明中写清影响。

## UI 规则

- C 端页面应保持移动优先、层次清楚、轻量 colorful，但不要做后台仪表盘。
- 使用 shadcn CSS variables 和语义 token，不要在组件中散落硬编码品牌色。
- 按钮、输入、弹窗、下拉、状态组件优先使用 `common` 或 `ui` 组件。
- 不允许出现文字溢出、按钮遮挡或移动端布局重叠。

## 安全规则

- 用户输入、远程内容和模型输出都是不可信内容。
- 不要把模型输出直接渲染为 raw HTML。
- 如果以后加入 Markdown 渲染，必须先清洗输出。
- 服务端环境变量不得泄露到客户端；只有 `NEXT_PUBLIC_*` 能进入浏览器。
- 认证、数据库、支付、对象存储、邮件、短信、Analytics、Sentry、i18n、PWA、CMS、Storybook、全局状态库和 Edge Runtime 都不是 v1 默认能力，引入前必须确认。

## 验证命令

```bash
export NVM_DIR="$HOME/.nvm" && . "$NVM_DIR/nvm.sh"
corepack pnpm@11.5.1 verify
corepack pnpm@11.5.1 test:e2e
docker build -t c-starter .
docker run --rm -p 3000:3000 c-starter
curl http://localhost:3000/api/health
```
