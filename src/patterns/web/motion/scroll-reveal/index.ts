import type { PatternMeta } from '../../../types';
import reactCode from './code/react.tsx?raw';
import reactCss from './code/ScrollReveal.module.css?raw';
import prompt from './prompts/react.md?raw';

export const meta: PatternMeta = {
  platform: 'web',
  category: 'motion',
  slug: "scroll-reveal",
  title: "滚动驱动渐入",
  summary: "使用 IntersectionObserver 让卡片进入滚动视口时逐个显现。",
  tags: ["滚动", "渐入", "动效"],
  createdAt: '2026-12-03',
  implementations: [
    {
      framework: 'react',
      label: 'React',
      files: [
        { path: 'ScrollReveal.tsx', lang: 'tsx', content: reactCode },
        { path: 'ScrollReveal.module.css', lang: 'css', content: reactCss },
      ],
      prompt,
    },
  ],
};
