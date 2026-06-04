# UI 指南

## 视觉方向

默认风格是 C 端、轻量 colorful、留白充足。可以使用青绿、珊瑚、柠檬黄、紫色等小面积点缀，但主体仍以清晰阅读为第一优先级。

避免：

- 后台仪表盘式密集布局。
- 大量嵌套卡片。
- 单调灰色页面。
- 过度渐变和装饰图形。

## 主题 token

主题变量集中在 `src/app/globals.css`。组件优先使用：

- `background`
- `foreground`
- `primary`
- `secondary`
- `muted`
- `border`
- `ring`
- `destructive`

不要在业务组件中散落硬编码品牌色。确需局部强调时，用少量 Tailwind 色阶表达示例视觉。

## 组件使用

- 页面布局使用 `PageContainer` 和 `PageHeading`。
- 主要按钮使用 `AppButton`。
- 空、错、加载状态使用 `EmptyState`、`ErrorState`、`LoadingState`。
- shadcn 基础组件只放在 `src/components/ui`。

## 动效

motion 只能出现在明确客户端交互组件中。动效应服务于状态变化或层次引导，不要让整页为了动画变成 Client Component。

## 响应式

所有页面都必须在移动端可读。按钮文字不能溢出，卡片不能互相遮挡，首屏内容不能被固定导航覆盖。
