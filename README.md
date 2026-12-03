# 实现库

按 **平台（移动端 / Web）→ 分类 → 条目** 组织的 UI 展示形式速查站。每个条目提供：

- 一个在页面里**真实运行**的演示
- **可一键复制的最小可运行代码**
- **可一键复制的 AI 提示词**

唯一方案来源：[docs/plan-v1.md](docs/plan-v1.md)，冲突时先改方案再改代码。

## 开发

```bash
npm install
npm run dev          # http://localhost:5173，/api 代理到 http://localhost:8080
npm run build
npm run lint
npm run test         # vitest
```

## 新增条目

```bash
npm run new:pattern -- --platform mobile --category nav --slug my-pattern --title "标题"
```

生成 `src/patterns/<platform>/<category>/<slug>/` 目录与模板，索引由 `import.meta.glob` 自动收录。

## 技术栈

React 19 + Vite 8 + TypeScript + antd 6 + React Router 7 + shiki + CSS Modules + vitest。

视觉：极简白，唯一强调色 `#2f6fed`，Noto Sans SC。
