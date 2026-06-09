# Colorway Starter

Colorway Starter 是一个面向 C 端应用的 Next.js App Router starter。它适合作为 GitHub Template 使用，clone 后替换品牌、内容、数据源和业务集成。

这个模板默认假设 AI 会参与主要开发，因此仓库内置了清晰的目录边界、中文约束文档、验证脚本、CI 和轻量架构边界检查。

## 适用范围

适合：

- landing page、产品页、内容型网站。
- 用户门户、轻量会员区。
- AI 产品前端和需要安全处理模型输出的 C 端应用。

不默认支持：

- 后台管理系统。
- 多模板市场或 CLI 生成器。
- 数据库、认证、支付、对象存储、邮件、短信、Analytics、Sentry、i18n、PWA、CMS、Storybook、全局状态库或 Edge Runtime。

这些能力应在具体项目中先确认方案，再单独引入。

## 技术栈

- Next.js App Router + TypeScript
- Tailwind CSS v4 + shadcn/ui + lucide-react
- Server Components 优先，Client Components 只承载明确交互
- TanStack Query 仅用于客户端交互数据
- React Hook Form + Zod
- Vitest + Playwright
- Docker standalone output

## AI 文档入口

- `AGENTS.md`：AI 代理工作入口，包含规则优先级、环境、目录、验证和安全要求。
- `NEXTJS_AI_CONSTRAINTS.md`：Next.js、Server/Client Component、缓存、API Route 和安全边界细则。
- `docs/codex-playbook.md`：AI 日常执行流程和验证矩阵。
- `docs/agents/*`：调试、TDD 和原型验证等可选工程流程。
- `docs/repo-map.md`：常见需求应该修改的位置。
- `docs/templates/*`：任务说明、变更报告和 ADR 模板。

## Clone 后 TODO

- [ ] 替换 `package.json` 的 `name`、页面 metadata 和文案。
- [ ] 替换 `NEXT_PUBLIC_APP_NAME`、导航项、品牌色 token 和 favicon；品牌色优先集中改 `src/app/globals.css` 的语义变量。
- [ ] 用真实业务数据替换 `src/lib/mocks/*`，但保留 `src/server/queries/*` 作为页面级读取入口。
- [ ] 选择认证、数据库、支付、Analytics、Sentry、i18n 等方案前先做人工确认，不要直接引入。
- [ ] 根据目标部署平台调整 Docker、环境变量和 CI。
- [ ] 使用 `docs/templates/adr.md` 记录重大技术决策。
- [ ] 如 ADR 较长，放到 `docs/adr/YYYY-MM-DD-决策标题.md`，并在 `DECISIONS.md` 加索引。
- [ ] 运行 `pnpm verify`、`pnpm test:e2e` 和 Docker 烟测。

## 本地开发

在 WSL/nvm 环境中运行 Node 相关命令前，先执行：

```bash
export NVM_DIR="$HOME/.nvm" && . "$NVM_DIR/nvm.sh"
nvm use
```

然后安装依赖并启动：

```bash
corepack pnpm@11.5.1 install
corepack pnpm@11.5.1 dev
```

## 验证

```bash
corepack pnpm@11.5.1 check:boundaries
corepack pnpm@11.5.1 verify
corepack pnpm@11.5.1 test:e2e
docker build -t c-starter .
docker run --rm -p 3000:3000 c-starter
curl http://localhost:3000/api/health
```
