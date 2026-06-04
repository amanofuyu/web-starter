# Colorway Starter

Colorway Starter 是一个面向 C 端应用的 Next.js App Router starter。它适合作为 GitHub Template 使用，clone 后再替换品牌、内容、数据源和业务集成。

## 技术栈

- Next.js App Router + TypeScript
- Tailwind CSS v4 + shadcn/ui + lucide-react
- Server Components 优先，Client Components 只承载明确交互
- TanStack Query 仅用于客户端交互数据
- React Hook Form + Zod
- Vitest + Playwright
- Docker standalone output

## Clone 后 TODO

- [ ] 替换 `package.json` 的 `name`、`metadata` 和页面文案。
- [ ] 替换 `NEXT_PUBLIC_APP_NAME`、导航项、品牌色和 favicon。
- [ ] 用真实业务数据替换 `src/lib/mocks/*`，但保留 `src/server/queries/*` 作为页面级读取入口。
- [ ] 选择认证、数据库、支付、Analytics、Sentry、i18n 等方案前先做人工确认，不要直接引入。
- [ ] 根据目标部署平台调整 Docker、环境变量和 CI。
- [ ] 运行 `pnpm verify`、`pnpm test:e2e` 和 Docker 烟测。

## 本地开发

在 WSL/nvm 环境中运行 Node 相关命令前，先执行：

```bash
export NVM_DIR="$HOME/.nvm" && . "$NVM_DIR/nvm.sh"
```

然后安装依赖并启动：

```bash
corepack pnpm@11.5.1 install
corepack pnpm@11.5.1 dev
```

## 验证

```bash
corepack pnpm@11.5.1 verify
corepack pnpm@11.5.1 test:e2e
docker build -t c-starter .
docker run --rm -p 3000:3000 c-starter
curl http://localhost:3000/api/health
```
