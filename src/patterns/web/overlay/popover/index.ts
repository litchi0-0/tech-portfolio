import type { PatternMeta } from '../../../types';
import reactCode from './code/react.tsx?raw';
import reactCss from './code/Popover.module.css?raw';
import prompt from './prompts/react.md?raw';

export const meta: PatternMeta = {
  platform: 'web',
  category: 'overlay',
  slug: "popover",
  title: "Popover / Tooltip",
  summary: "将浮层锚定在触发器上，并按容器剩余空间切换方向。",
  tags: ["浮层", "定位", "键盘"],
  createdAt: '2026-12-03',
  implementations: [
    {
      framework: 'react',
      label: 'React',
      files: [
        { path: 'Popover.tsx', lang: 'tsx', content: reactCode },
        { path: 'Popover.module.css', lang: 'css', content: reactCss },
      ],
      prompt,
    },
  ],
};
