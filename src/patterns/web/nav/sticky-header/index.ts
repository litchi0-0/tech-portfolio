import type { PatternMeta } from '../../../types';
import reactCode from './code/react.tsx?raw';
import reactCss from './code/StickyHeader.module.css?raw';
import prompt from './prompts/react.md?raw';

export const meta: PatternMeta = {
  platform: 'web',
  category: 'nav',
  slug: "sticky-header",
  title: "Sticky 顶栏",
  summary: "滚动时顶栏吸附在容器顶部，并收缩为紧凑状态。",
  tags: ["滚动", "吸顶", "导航"],
  createdAt: '2026-12-03',
  implementations: [
    {
      framework: 'react',
      label: 'React',
      files: [
        { path: 'StickyHeader.tsx', lang: 'tsx', content: reactCode },
        { path: 'StickyHeader.module.css', lang: 'css', content: reactCss },
      ],
      prompt,
    },
  ],
};
