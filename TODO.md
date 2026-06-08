# Clone 后替换清单

- [ ] 项目名：替换 `Colorway Starter`、`colorway-starter` 和页面 metadata。
- [ ] 品牌：替换导航、Logo、主题 token、favicon 和首页文案；品牌色优先集中改 `src/app/globals.css` 的语义变量。
- [ ] 示例数据：替换 `src/lib/mocks/products.ts` 与 `src/lib/mocks/user.ts`。
- [ ] 数据边界：保留 `src/server/queries/*`，不要让页面直接读取 mock 或裸 `fetch`。
- [ ] 认证：如需要真实登录，先确认 provider，再在服务端完成权限判断。
- [ ] 环境变量：复制 `.env.example`，确认 server-only 与 `NEXT_PUBLIC_*` 边界。
- [ ] 验收：运行 `pnpm verify`、`pnpm test:e2e`、Docker build 和 `/api/health` 烟测。
