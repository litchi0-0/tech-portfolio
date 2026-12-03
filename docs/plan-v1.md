# 实现库 v1 实施方案

> 2026-12-03 由三轮 grill 对话定稿。本文件是前端（`tech-portfolio`）与后端（`nu-server`）两条实现线的**共同输入**，两边都以此为准，冲突时先改本文再改代码。
>
> 修订：2026-12-03 B 阶段验收后同步 §9（guard 拆分、原子 upsert 及死锁原因）、§10（B3/B4 修复提交、HTTP 状态码说明）。

## 1. 目标

把 `tech-portfolio` 原地重建为「**实现库**」：按 **平台（移动端 / Web）→ 分类 → 条目** 组织的 UI 展示形式速查站。每个条目提供：

- 一个在页面里**真实运行**的演示
- **可一键复制的最小可运行代码**
- **可一键复制的 AI 提示词**（简短精准，丢给任何 AI 能一次复现）

后端只负责**计数**（代码复制 / 提示词复制 / 浏览）。以后在别的界面遇到新动效或展现形式，加一个文件夹 + 一次 git 提交即可入库。

## 2. 已锁定的决策

| 项 | 决策 |
|---|---|
| 位置 | `tech-portfolio/` 原地重建；清空 `src/`；删 `deploy.ps1`、`DEPLOY_NOTES.md`、`docs/superpowers/`、`public/icons.svg`；保留 `.git` |
| 受众 | 个人优先、公开可访问 |
| 内容来源 | 文件驱动（git）。**不做后台 / 登录 / 内容 CRUD**；旧 `Admin`、`Login`、`api/`、JWT 全删（旧 `/admin/portfolio/*` 在 nu-server 从未实现） |
| 移动端定义 | **移动端特有的展示形式**（底部 TabBar 等），与实现框架无关 |
| 条目结构 | 条目 = 展示形式 → N 个实现 `{框架, 代码, 提示词, 计数}`；**v1 每条目只做 React 实现**，数据结构按多实现设计 |
| 演示规则 | 有 React 实现的页面内真演示；否则截图 / ≤10s 录屏；**不做假演示** |
| 视觉 | 极简白：白底 + 一个强调色 + Noto Sans SC；左侧树形导航 + 右侧内容；站点名「实现库」 |
| 前端栈 | React 19 + Vite 8 + TypeScript + antd 6 + React Router 7 + shiki + CSS Modules + vitest。不引入 Tailwind / React Query |
| 后端 | nu-server 新增 `pattern` 包，只做计数：匿名 + `X-App-Key` + 单 IP 限流 + 60s 去重 |
| 部署 | 生产 Nginx 反代 `/api/` → 8080；本地 Vite proxy；**v1 不含上线** |
| 非目标 | 用户系统、评论、全文搜索、i18n、暗色模式 |
| 工具 | herdr 两个工作区并行（前端 / 后端）；git 只本地提交，**不 push** |

## 3. 分类树

```
mobile（移动端）
├── nav        导航          TabBar / NavBar / 分段控件
├── overlay    容器与浮层    底部抽屉 / 侧滑抽屉 / 弹窗 / ActionSheet / Toast
├── display    数据展示      轮播 / 列表 / 卡片 / 吸顶
├── motion     动效          页面转场 / 列表渐入 / 点赞 / 数字滚动
└── feedback   反馈与加载    下拉刷新 / 上拉加载 / 骨架屏 / 空状态
web
├── nav        导航          顶栏 / 侧边栏 / 面包屑 / Tabs
├── overlay    容器与浮层    抽屉 / 模态框 / Popover / 灯箱
├── display    数据展示      表格 / 列表 / 卡片 / 轮播 / 手风琴
└── motion     动效          悬停 / 滚动驱动 / 转场 / 骨架屏
```

标签做跨分类的横向筛选（如 `拖拽`、`手势`、`CSS-only`、`滚动`）。

## 4. 第一批 20 个条目

| # | 平台 | 分类 | slug | 标题 | 要点 |
|---|---|---|---|---|---|
| 1 | mobile | nav | bottom-tab-bar | 底部 TabBar | 图标 + 文字、选中态、徽标 |
| 2 | mobile | nav | nav-bar | 顶部 NavBar | 返回、标题、右侧操作、沉浸式 |
| 3 | mobile | nav | segmented-control | 分段控件 | 滑块跟随动画 |
| 4 | mobile | overlay | bottom-sheet | 底部抽屉 BottomSheet | 半屏、拖拽关闭、遮罩 |
| 5 | mobile | overlay | action-sheet | ActionSheet | 上滑动画、取消项 |
| 6 | mobile | overlay | toast | Toast 轻提示 | 自动消失、队列 |
| 7 | mobile | display | swiper | 轮播 Swiper | 触摸滑动、指示点、自动播放 |
| 8 | mobile | display | swipe-action | 列表左滑操作 | 手势阈值、删除 / 置顶 |
| 9 | mobile | motion | list-stagger | 列表渐入动效 | stagger、进入动画 |
| 10 | mobile | feedback | pull-to-refresh | 下拉刷新 | 拖拽、阈值、loading |
| 11 | mobile | feedback | skeleton | 骨架屏 | 占位、闪动 |
| 12 | web | nav | sticky-header | Sticky 顶栏 | 吸顶、滚动收缩 |
| 13 | web | nav | tabs | Tabs 选项卡 | 指示条滑动、键盘切换 |
| 14 | web | overlay | sidebar-drawer | 侧边抽屉 | 推入 / 覆盖、遮罩、Esc |
| 15 | web | overlay | modal | 模态框 | 遮罩、焦点、关闭动画 |
| 16 | web | overlay | popover | Popover / Tooltip | 定位、触发、箭头 |
| 17 | web | display | accordion | 手风琴 | 高度动画 |
| 18 | web | display | virtual-list | 虚拟列表 | 长列表、性能 |
| 19 | web | motion | card-hover | 卡片悬停动效 | hover、抬升、光泽 |
| 20 | web | motion | scroll-reveal | 滚动驱动渐入 | IntersectionObserver |

计数 key = `{platform}.{category}.{slug}.react`，例 `mobile.nav.bottom-tab-bar.react`。

## 5. 条目目录与数据模型

```
src/patterns/
├── index.ts              # 注册索引：import.meta.glob('./*/*/*/index.ts', { eager: true }) 自动收集
├── types.ts
├── categories.ts         # 分类树定义（id、label、顺序）
├── registry.test.ts      # 完整性测试
└── mobile/nav/bottom-tab-bar/
    ├── index.ts          # export const meta: PatternMeta
    ├── Demo.tsx          # 演示（真运行）
    ├── Demo.module.css
    ├── code/react.tsx    # 最小可运行代码（?raw 引入）
    └── prompts/react.md  # 三段式提示词（?raw 引入）
```

```ts
// types.ts
export type Platform = 'mobile' | 'web';
export type Framework = 'react' | 'miniprogram' | 'flutter' | (string & {});

export interface CodeFile {
  path: string;                                           // 'BottomTabBar.tsx' | 'BottomTabBar.module.css'
  lang: 'tsx' | 'css' | 'wxml' | 'wxss' | 'js' | 'dart';
  content: string;
}

export interface Implementation {
  framework: Framework;
  label: string;                                          // 'React' | '小程序' | 'Flutter'
  files: CodeFile[];                                      // 按文件分段复制
  prompt: string;                                         // 三段式提示词
}

export interface PatternMeta {
  platform: Platform;
  category: string;                                       // 'nav' | 'overlay' | 'display' | 'motion' | 'feedback'
  slug: string;                                           // kebab-case，全局唯一
  title: string;
  summary: string;                                        // 一句话说明，≤ 60 字
  tags: string[];
  source?: string;                                        // 参考来源（URL 或描述）
  createdAt: string;                                      // 'YYYY-MM-DD'
  implementations: Implementation[];
}

export const countKey = (m: PatternMeta, fw: Framework) =>
  `${m.platform}.${m.category}.${m.slug}.${fw}`;
```

`registry.test.ts` 断言：key 唯一；每个分类在 `categories.ts` 存在；每个实现 ≥ 1 个文件且提示词非空；提示词含三段标题；slug 为 kebab-case。

## 6. 提示词模板与代码规范

**提示词**：每条实现一个，中文，正文 ≤ 150 字，固定三段：

```md
## 目标
<一句话：做什么、用在哪>

## 约束
- 平台/框架：React + TypeScript，不依赖第三方动画库
- 触发/交互：<点击 / 拖拽 / 滚动 …>
- 关键参数：<尺寸、时长、缓动 …>

## 验收
- <可观察的通过标准 1>
- <可观察的通过标准 2>
```

**代码**：最小可运行；自包含组件 + 同名 CSS Module；只在非显而易见处写中文注释；除 `react` 外不引第三方（若基于 antd 实现则在提示词约束里写明）。

## 7. 前端架构

```
src/
├── main.tsx
├── App.tsx                      # 路由：/ 、/:platform、/:platform/:category、/:platform/:category/:slug
├── index.css                    # 设计 tokens（CSS 变量）
├── layouts/SiteLayout.tsx       # 顶栏（站名 + 过滤框）+ 左侧树 + 右内容
├── components/
│   ├── Sidebar/                 # 平台→分类 树，条目数徽标，标题/标签过滤
│   ├── PatternCard/             # 列表卡片：标题、摘要、标签、复制数
│   ├── DemoFrame/               # PhoneFrame(375×812，可缩放) / DesktopFrame
│   ├── CodeBlock/               # shiki 高亮，多文件 Tabs，复制按钮
│   ├── CopyButton/              # 复制 → 上报 → ✓ 1.5s；失败提示
│   └── TagList/
├── pages/
│   ├── Home/                    # 概览：总数、最近新增 5、复制最多 5
│   ├── PatternList/             # 分类下的卡片网格
│   └── PatternDetail/           # 演示 → Tabs(代码 | 提示词) → 说明 / 来源 / 标签
├── patterns/                    # §5
├── api/patterns.ts              # fetch 封装 + X-App-Key，相对路径 /api
├── hooks/useCounts.ts           # 批量拉取 + 乐观更新 + 60s 客户端去重
├── utils/clipboard.ts
└── scripts/new-pattern.mjs      # 脚手架
vite.config.ts                   # server.proxy '/api' → 'http://localhost:8080'
```

**脚手架**：`npm run new:pattern -- --platform mobile --category nav --slug bottom-tab-bar --title "底部 TabBar"` → 生成 §5 的目录与模板文件（meta 已填好、Demo 为占位、prompt 含三段骨架），索引靠 glob 自动收录无需改动。

**视觉规范（极简白）**

- 背景 `#ffffff`，侧栏 `#f7f8fa`，边框 `#e5e7eb`，正文 `#1f2328`，次要文字 `#6b7280`
- 唯一强调色 `#2f6fed`：链接、选中态、主按钮、复制按钮
- 字体：Noto Sans SC（系统回退）；代码 JetBrains Mono / 系统等宽
- 字号：正文 14，页标题 20，区块标题 16，代码 13；行高 1.6
- 侧栏固定 260px；内容区最大宽 1080px，内边距 32px
- 手机壳：375×812，圆角 40，1px 边框 `#d1d5db`，顶部一条刘海线；容器不够宽时 `transform: scale()` 等比缩放
- 不做暗色模式、不做主题切换

## 8. 接口契约（前后端共同遵守）

Base `/api/patterns`，请求头 `X-App-Key: impl_lib_web_2026`，响应统一 `{ code, message, data }`，成功 `code = 200`。

| 方法 | 路径 | 入参 | data | 说明 |
|---|---|---|---|---|
| POST | `/{key}/copy` | body `{ "kind": "code" \| "prompt" }` | `PatternStatResponse` | 计一次复制。同 IP 同 key 同 kind 60s 内重复请求：返回当前值，**不累加**，`code` 仍 200 |
| POST | `/{key}/view` | — | `PatternStatResponse` | 计一次浏览，同样 60s 去重 |
| GET | `/counts?keys=a,b,c` | query，≤ 200 个 key | `{ [key]: PatternStatResponse }` | 批量取计数；未入库的 key 返回全 0 |

```json
PatternStatResponse = {
  "key": "mobile.nav.bottom-tab-bar.react",
  "codeCopies": 12,
  "promptCopies": 7,
  "views": 340
}
```

错误走 `BusinessException`：`400` key 格式非法 / kind 非法 / keys 超限；`403` App Key 校验失败；`429` 单 IP 超限。

Key 正则：`^(mobile|web)\.[a-z0-9-]+\.[a-z0-9-]+\.[a-z0-9-]+$`，长度 ≤ 128。

## 9. 后端设计（nu-server，新包 `pattern/`，自包含，不改 `divination`）

```
com.aihy.nuclearledger.pattern/
├── PatternStat.java             @Entity → 表 pattern_stats（ddl-auto 自动建表，不写 DDL）
│                                id, key(unique, 128), codeCopies, promptCopies, views, createdAt, updatedAt
│                                时间字段 @JsonFormat("yyyy-MM-dd HH:mm:ss") + @PrePersist/@PreUpdate（照抄 Category）
├── PatternStatRepository.java   findByKey / findByKeyIn；三条 @Modifying 原生 upsert（见下方「自增」一条）
├── PatternStatDtos.java         CopyRequest{ kind }, PatternStatResponse, CountsResponse(Map<String, PatternStatResponse>)
├── PatternGuard.java            checkCopy(request, key, kind)：kind 只认 code / prompt，格式校验先于任何共享状态；
│                                checkView(request, key)：kind 固定 view，不对外暴露；check(request)：counts 只读入口。
│                                三者都按 ① App Key（AppRepository.findByAppKey + status=1）
│                                → ② 单 IP 限流（自有内存固定窗口 120 次/小时，无全局上限）
│                                → ③ 去重（ip + key + kind 60s，ConcurrentHashMap，@Scheduled 清理）
│                                顺序不可调换；去重命中返回 false 表示「不计」
├── PatternService.java          recordCopy / recordView：guard → 单条原子 upsert → 读回统计；counts(keys)
└── PatternController.java       @Tag("Pattern 实现库计数")，三个接口，构造注入，先 guard 再 service
```

- **自增用单条原生 upsert**（MySQL 8）：`INSERT INTO pattern_stats (pattern_key, code_copies, prompt_copies, views, created_at, updated_at) VALUES (:key, 1, 0, 0, NOW(), NOW()) ON DUPLICATE KEY UPDATE code_copies = code_copies + 1, updated_at = NOW()`（prompt / views 同理）。**不要**改回「UPDATE 0 行 → INSERT」：REPEATABLE READ 下 0 行 UPDATE 会加间隙锁，两个并发首写各持间隙锁再 INSERT 互相等待 → 死锁 1213（本地 30 组并发实测 30/30 失败，改 upsert 后 0/30）；`INSERT IGNORE` 也救不了，锁来自 UPDATE。代价是自增 id 有空洞，bigint 无实际影响。
- `SecurityConfig`：在 `/api/**` authenticated 之前加 `requestMatchers("/api/patterns/**").permitAll()`
- `application.yml` 新增（与 divination 同名配置**互相独立**，避免联动）：

```yaml
pattern:
  rate-limit:
    per-ip-per-hour: ${PATTERN_RATE_IP_HOUR:120}
    trust-proxy: ${PATTERN_TRUST_PROXY:false}
  dedupe-seconds: ${PATTERN_DEDUPE_SECONDS:60}
```

- 种子 `sql/pattern_app.sql`，幂等：

```sql
INSERT INTO apps (name, app_key, description, status, created_at)
SELECT '实现库 Web', 'impl_lib_web_2026', '实现库站点计数', 1, NOW()
WHERE NOT EXISTS (SELECT 1 FROM apps WHERE app_key = 'impl_lib_web_2026');
```

- 同步更新 `openapi.json`、`CLAUDE.md` / `AGENTS.md`（项目结构、新接口、配置项、App Key 说明）
- 单测（纯 Mockito，禁 `@SpringBootTest`，不起 Spring 上下文；当前 50 例）：
  - `PatternGuardTest`：App Key 拒绝 → 403；超限 → 429；同 ip+key+kind 60s 内第二次不计；顺序（Key 校验先于限流）；copy 传 kind=view 在去重命中时仍 400；浏览与复制互不去重
  - `PatternServiceTest`：upsert 后读回统计；counts 对未入库 key 返回 0
  - `PatternControllerTest`：守卫先于业务执行（含用真实 Guard 的 kind=view 回归）
- 不做用户 / app 维度隔离（计数是全局的）；不记录 IP

## 10. 执行计划（提交切片）

| 阶段 | 仓库 | 提交信息 | 内容 |
|---|---|---|---|
| 0 | tech-portfolio | `docs: 实现库 v1 实施方案` | 本文件 |
| A | tech-portfolio | `feat: 实现库骨架——布局、导航、路由、注册索引、脚手架、计数接入，跑通底部 TabBar` | 清空旧 src；§7 全部；条目 #1；vitest |
| B1 | nu-server | `feat: 新增 pattern 计数模块（实体/服务/接口/守卫/单测）` | §9 代码 + 测试 + SecurityConfig + yml |
| B2 | nu-server | `chore: 注册实现库 Web 应用并同步文档与 openapi` | 种子 SQL + CLAUDE.md/AGENTS.md + openapi.json |
| B3 | nu-server | `fix: copy 接口在去重前拒绝 kind=view，统一返回 400` | 验收发现：guard 放过 view 且被去重短路（`db3b0ee`） |
| B4 | nu-server | `fix: 首次写入改为原子 upsert，消除并发首写的脏会话与死锁风险` | 验收发现：异常控制流 + 间隙锁死锁（`52c4d04`） |
| C1–C19 | tech-portfolio | `feat: 新增条目——<标题>`（每条 1 提交） | 条目 #2–#20 |
| D | tech-portfolio | `chore: 替换为 macOS 部署脚本并补充 Nginx 反代说明` | deploy.sh + docs/deploy.md |

- A 与 B 并行（契约见 §8）。C 顺序执行，每条提交前 `npm run build` 与 `npx vitest run` 必须绿。
- nu-server 工作区的未跟踪文件（`.DS_Store`、`docs/superpowers/plans/2026-09-16-portfolio-module.md`）**不要顺手提交**，只 add 本任务 touched 的文件（`AGENTS.md` 已随 B2 纳入版本控制）。
- 后端业务错误经 `GlobalExceptionHandler` 一律 HTTP 400、真实 code 在 JSON body——前端成功判定用 `HTTP 200 && body.code === 200`，失败一律静默降级。

## 11. v1 验收（2026-12-03 全部通过）

- [x] 前端 `npm run build` 通过，`npx vitest run` 全绿，`npm run lint` 无错误
- [x] 20 个条目全部有真演示、代码、提示词；`registry.test.ts` 通过
- [x] nu-server `./mvnw test -Dtest='Pattern*Test'` 全绿（50 例）
- [x] 本地联调：起 MySQL + `./mvnw spring-boot:run` + `npm run dev`，复制代码 / 提示词、打开详情页，`pattern_stats` 表正确累加；60s 内重复操作不累加
- [x] 不含上线部署

> 完成记录（2026-12-03）：tech-portfolio 在原远程 `e7e651b` 之上有 24 个本地提交（终 `87141dd`）；nu-server 4 个（`63ae9c1` → `52c4d04`）；均未 push。上线按 §12 由用户手动执行。

## 12. 部署说明（v1 之后，由用户执行）

1. Nginx 站点配置增加（确认已有 `/uploads/` 等反代不冲突）：

```nginx
location /api/ {
    proxy_pass         http://127.0.0.1:8080;
    proxy_http_version 1.1;
    proxy_set_header   Host              $host;
    proxy_set_header   X-Real-IP         $remote_addr;
    proxy_set_header   X-Forwarded-For   $proxy_add_x_forwarded_for;
    proxy_set_header   X-Forwarded-Proto $scheme;
}
```

2. 确认 Nginx 已透传 `X-Forwarded-For` 后，生产配置设 `PATTERN_TRUST_PROXY=true`（divination 的 `DIVINATION_TRUST_PROXY` 是否同步改由用户决定）
3. 建议 8080 只对 `127.0.0.1` 开放（安全组 / iptables）
4. 前端 `deploy.sh`：`npm run build` → `scp -r dist/* root@114.55.67.239:/var/www/tech-portfolio/`
5. 后端：nu-server 现有 `./deploy.sh`，之后在库上执行一次 `sql/pattern_app.sql`
