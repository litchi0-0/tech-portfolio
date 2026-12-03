# 实现库

实现库是一个按 **平台（移动端 / Web）→ 分类 → 条目** 组织的 UI 实现速查站。每个条目都有可交互的演示、可逐文件复制的 React 代码，以及可直接复制的中文提示词。

## 本地开发

```bash
npm ci
npm run dev     # 启动开发服务，默认 http://localhost:5173
npm run build   # 类型检查并构建到 dist/
npm run lint
npm run test
```

开发服务把 `/api` 代理到 `http://localhost:8080`。计数后端未启动时，演示和复制仍然可用。

## 新增条目

```bash
npm run new:pattern -- --platform mobile --category nav --slug my-pattern --title "标题"
```

脚手架在 `src/patterns/<platform>/<category>/<slug>/` 生成元数据、演示、代码和提示词模板，注册索引会自动收录。

- [v1 实施方案](docs/plan-v1.md)
- [生产部署说明](docs/deploy.md)
