import type { PatternMeta } from '../../../types';
import reactCode from './code/react.tsx?raw';
import reactCss from './code/VirtualList.module.css?raw';
import prompt from './prompts/react.md?raw';

export const meta: PatternMeta = {
  platform: 'web',
  category: 'display',
  slug: "virtual-list",
  title: "虚拟列表",
  summary: "在固定高视口中，仅渲染可见范围附近的万条列表记录。",
  tags: ["滚动", "性能", "列表"],
  createdAt: '2026-12-03',
  implementations: [
    {
      framework: 'react',
      label: 'React',
      files: [
        { path: 'VirtualList.tsx', lang: 'tsx', content: reactCode },
        { path: 'VirtualList.module.css', lang: 'css', content: reactCss },
      ],
      prompt,
    },
  ],
};
