# 仓库地图

本文档帮助 AI 和人类快速定位常见改动位置。规则入口仍然是 `AGENTS.md`。

## 常见任务

| 任务 | 优先修改位置 | 注意事项 |
| --- | --- | --- |
| 改首页内容 | `src/app/page.tsx` | 页面保持 Server Component，数据走 query 层。 |
| 改商品详情 | `src/app/products/[id]/page.tsx`、`src/server/queries/products.ts` | 不直接导入 mock。 |
| 接真实商品数据 | `src/server/queries/products.ts` | 保持页面调用方式稳定。 |
| 接真实用户数据 | `src/server/queries/user.ts` | 先确认认证和权限方案。 |
| 改登录表单 | `src/features/login/login-form.tsx` | 表单可用 Client Component，校验继续用 Zod。 |
| 增加客户端交互面板 | `src/features/*` | 只把交互部分做成 Client Component。 |
| 增加通用按钮或状态包装 | `src/components/common/*` | 优先复用 shadcn 基础组件。 |
| 新增 shadcn 基础组件 | `src/components/ui/*` | 先查官方文档，不放业务逻辑。 |
| 新增 API Route | `src/app/api/*/route.ts` | 必须校验输入，避免泄露内部错误。 |
| 改 API fetch 行为 | `src/server/api/fetcher.ts`、`src/lib/api/*` | 服务端 JSON fetch 层改 fetcher；错误和 schema 工具改 `src/lib/api/*`。 |
| 改环境变量 | `.env.example`、`src/lib/env.ts` | 区分 server-only 和 `NEXT_PUBLIC_*`。 |
| 改主题 token | `src/app/globals.css` | 业务组件不要散落硬编码品牌色。 |
| 改 Docker 部署 | `Dockerfile`、`docker-compose.yml`、`docs/docker-deploy.md` | standalone runtime 使用 `node server.js`。 |
| 改验证流程 | `package.json`、`.github/workflows/ci.yml` | 同步更新 `docs/codex-playbook.md`。 |
| 改 AI 工程流程 | `docs/agents/*`、`docs/codex-playbook.md` | 保持中文，不能覆盖 `AGENTS.md` 的规则优先级。 |
| 写任务说明 | `docs/templates/ai-task.md`、`docs/templates/bugfix-task.md`、`docs/templates/review-task.md` | 先选最贴近任务类型的模板。 |

## 不要优先修改的位置

- 不要为了单个页面需求修改 `src/components/ui/*`。
- 不要让 Client Component 导入 `src/server/*`。
- 不要让页面直接导入 `src/lib/mocks/*`。
- 不要在 `src/providers/*` 承载页面级数据读取。
- 不要在 Middleware 中放复杂业务逻辑、数据库访问或大量 SDK 调用。

## 决策记录

以下变更应使用 `docs/templates/adr.md` 记录到 `DECISIONS.md` 或独立 ADR：

- 认证方案。
- 数据库、ORM 或 CMS。
- 支付、短信、邮件、对象存储。
- 部署平台、运行时或 Edge Runtime。
- 全局状态管理。
- 缓存策略影响用户可见数据。
- 新增生产依赖或大型开发工具。

推荐位置：

- 简短决策：直接追加到 `DECISIONS.md`。
- 较长决策：创建 `docs/adr/YYYY-MM-DD-决策标题.md`，并在 `DECISIONS.md` 加索引。
