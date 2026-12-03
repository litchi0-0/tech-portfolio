import type { PatternMeta } from '../../../types';
import reactCode from './code/react.tsx?raw';
import reactCss from './code/Skeleton.module.css?raw';
import prompt from './prompts/react.md?raw';

export const meta: PatternMeta = {
  platform: 'mobile',
  category: 'feedback',
  slug: "skeleton",
  title: "骨架屏",
  summary: "用与内容等高的闪动占位呈现加载过程，完成后原位替换。",
  tags: ["CSS-only", "加载", "占位"],
  createdAt: '2026-12-03',
  implementations: [
    {
      framework: 'react',
      label: 'React',
      files: [
        { path: 'Skeleton.tsx', lang: 'tsx', content: reactCode },
        { path: 'Skeleton.module.css', lang: 'css', content: reactCss },
      ],
      prompt,
    },
  ],
};
