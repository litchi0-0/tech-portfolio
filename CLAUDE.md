# 实现库（tech-portfolio）

个人 UI 展示形式速查站。唯一方案来源：`docs/plan-v1.md`，冲突时先改方案再改代码，不要重新设计。

## 常用命令

- `npm run dev`：本地开发，`/api` 代理到 `http://localhost:8080`
- `npm run build`：tsc + vite 构建
- `npm run lint`：ESLint
- `npm run test`：vitest
- `npm run new:pattern -- --platform mobile --category nav --slug xxx --title "标题"`：新增条目脚手架

## 约定

- 全程中文注释与回复
- 视觉：极简白，唯一强调色 `#2f6fed`，Noto Sans SC，不做暗色模式
- 不引入 Tailwind / React Query；不加方案之外的依赖
- 条目放 `src/patterns/<platform>/<category>/<slug>/`，索引靠 `import.meta.glob` 自动收录
- 提示词固定三段：`## 目标` / `## 约束` / `## 验收`，正文 ≤ 150 字
- 计数接口失败要静默降级：计数显示 0，不阻塞页面，不弹错误
- git 只本地提交，不 push
