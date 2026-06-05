# shadcn/ui 维护说明

## 源码归属

`src/components/ui` 是 shadcn/ui vendored 源码区。它不是普通业务组件目录。

规则：

- 不放业务逻辑。
- 不导入 `src/features/*`、`src/server/*` 或 `src/lib/mocks/*`。
- 不为了单个页面需求修改底层组件。
- 不一次性安装完整组件库。
- 需要稳定业务用法时，在 `src/components/common` 包装。

这些边界由 `pnpm check:boundaries` 做轻量检查。

## 新增组件

新增前先查询 shadcn/ui 官方文档和当前 CLI 用法。新增后检查：

- 依赖是否显式写入 `package.json`。
- 文件是否进入 `src/components/ui`。
- 是否需要 common 包装。
- lint、typecheck 是否通过。

## 更新组件

更新 shadcn 组件应单独成一次变更。更新前后要检查 diff，避免覆盖本地必要调整。

## ESLint 说明

shadcn 文件常导出 variants 或 hook。`eslint.config.mjs` 对 `src/components/ui/**/*.tsx` 局部关闭 Fast Refresh 的“只导出组件”规则，避免 vendored 源码被误报。
