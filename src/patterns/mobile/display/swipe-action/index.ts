import type { PatternMeta } from '../../../types';
import reactCode from './code/react.tsx?raw';
import reactCss from './code/SwipeAction.module.css?raw';
import prompt from './prompts/react.md?raw';

export const meta: PatternMeta = {
  platform: 'mobile',
  category: 'display',
  slug: "swipe-action",
  title: "列表左滑操作",
  summary: "向左滑开列表项，露出可用的置顶和删除操作。",
  tags: ["拖拽", "手势", "列表"],
  createdAt: '2026-12-03',
  implementations: [
    {
      framework: 'react',
      label: 'React',
      files: [
        { path: 'SwipeAction.tsx', lang: 'tsx', content: reactCode },
        { path: 'SwipeAction.module.css', lang: 'css', content: reactCss },
      ],
      prompt,
    },
  ],
};
