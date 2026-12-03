#!/usr/bin/env node
/**
 * 条目脚手架：生成 §5 目录与模板文件。
 * 用法：npm run new:pattern -- --platform mobile --category nav --slug xxx --title "xxx"
 */
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const patternsDir = join(root, 'src', 'patterns');

/** 与 src/patterns/categories.ts 保持一致 */
const CATEGORY_LABELS = {
  mobile: {
    nav: '导航',
    overlay: '容器与浮层',
    display: '数据展示',
    motion: '动效',
    feedback: '反馈与加载',
  },
  web: {
    nav: '导航',
    overlay: '容器与浮层',
    display: '数据展示',
    motion: '动效',
  },
};

const KEBAB = /^[a-z0-9]+(-[a-z0-9]+)*$/;

function parseArgs(argv) {
  const args = {};
  for (let i = 0; i < argv.length; i++) {
    if (!argv[i].startsWith('--')) continue;
    const key = argv[i].slice(2);
    const value = argv[i + 1];
    if (value === undefined || value.startsWith('--')) {
      throw new Error(`参数 --${key} 缺少值`);
    }
    args[key] = value;
    i++;
  }
  return args;
}

function fail(message) {
  console.error(`[new:pattern] ${message}`);
  process.exit(1);
}

const args = parseArgs(process.argv.slice(2));
const { platform, category, slug } = args;
const title = args.title ?? '';

if (!platform || !Object.hasOwn(CATEGORY_LABELS, platform)) {
  fail(`--platform 必须是 ${Object.keys(CATEGORY_LABELS).join(' | ')}`);
}
if (!category || !Object.hasOwn(CATEGORY_LABELS[platform], category)) {
  fail(`--category 必须是 ${Object.keys(CATEGORY_LABELS[platform]).join(' | ')}`);
}
if (!slug || !KEBAB.test(slug)) {
  fail('--slug 必须是 kebab-case（小写字母 / 数字 / 中划线）');
}
if (!title.trim()) {
  fail('--title 不能为空');
}

const dir = join(patternsDir, platform, category, slug);
if (existsSync(dir)) {
  fail(`目录已存在：${dir}`);
}

const today = new Date().toISOString().slice(0, 10);
const catLabel = CATEGORY_LABELS[platform][category];
// JSON.stringify 生成合法的 TS 字符串字面量
const titleLit = JSON.stringify(title.trim());
const summaryLit = JSON.stringify(`${catLabel}分类下的展示形式，待补充说明。`);
const slugLit = JSON.stringify(slug);

const files = {
  'index.ts': `import type { PatternMeta } from '../../../types';
import reactCode from './code/react.tsx?raw';
import reactCss from './code/Index.module.css?raw';
import prompt from './prompts/react.md?raw';

export const meta: PatternMeta = {
  platform: '${platform}',
  category: '${category}',
  slug: ${slugLit},
  title: ${titleLit},
  summary: ${summaryLit},
  tags: [],
  createdAt: '${today}',
  implementations: [
    {
      framework: 'react',
      label: 'React',
      files: [
        { path: 'Index.tsx', lang: 'tsx', content: reactCode },
        { path: 'Index.module.css', lang: 'css', content: reactCss },
      ],
      prompt,
    },
  ],
};
`,
  'Demo.tsx': `import styles from './Demo.module.css';

export default function Demo() {
  return (
    <div className={styles.placeholder}>
      <p>演示占位：请实现「{${titleLit}}」的真实演示。</p>
    </div>
  );
}
`,
  'Demo.module.css': `.placeholder {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  color: #6b7280;
  font-size: 13px;
}
`,
  'code/react.tsx': `import styles from './Index.module.css';

/** TODO：实现最小可运行组件。 */
export default function Index() {
  return <div className={styles.root}>{${titleLit}}</div>;
}
`,
  'code/Index.module.css': `.root {
  padding: 16px;
  color: #1f2328;
}
`,
  'prompts/react.md': `## 目标
TODO：一句话说明做什么、用在哪。

## 约束
- 平台/框架：React + TypeScript，不依赖第三方动画库
- 触发/交互：TODO
- 关键参数：TODO

## 验收
- TODO：可观察的通过标准 1
- TODO：可观察的通过标准 2
`,
};

mkdirSync(join(dir, 'code'), { recursive: true });
mkdirSync(join(dir, 'prompts'), { recursive: true });
for (const [name, content] of Object.entries(files)) {
  writeFileSync(join(dir, name), content, 'utf8');
}

console.log(`[new:pattern] 已生成 ${platform}/${category}/${slug}`);
console.log(`  ${dir}`);
console.log('  下一步：补全 Demo、code/react.tsx、prompts/react.md，索引由 glob 自动收录。');
