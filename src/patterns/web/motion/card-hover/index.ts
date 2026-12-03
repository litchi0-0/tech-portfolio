import type { PatternMeta } from '../../../types';
import reactCode from './code/react.tsx?raw';
import reactCss from './code/CardHover.module.css?raw';
import prompt from './prompts/react.md?raw';

export const meta: PatternMeta = {
  platform: 'web',
  category: 'motion',
  slug: "card-hover",
  title: "卡片悬停动效",
  summary: "卡片悬停时抬升并扫过光泽，键盘聚焦也有反馈。",
  tags: ["CSS-only", "悬停", "动效"],
  createdAt: '2026-12-03',
  implementations: [
    {
      framework: 'react',
      label: 'React',
      files: [
        { path: 'CardHover.tsx', lang: 'tsx', content: reactCode },
        { path: 'CardHover.module.css', lang: 'css', content: reactCss },
      ],
      prompt,
    },
  ],
};
