import type { PatternMeta } from '../../../types';
import reactCode from './code/react.tsx?raw';
import reactCss from './code/Accordion.module.css?raw';
import prompt from './prompts/react.md?raw';

export const meta: PatternMeta = {
  platform: 'web',
  category: 'display',
  slug: "accordion",
  title: "手风琴",
  summary: "点击问题展开答案，同一时间只打开一项，内容高度平滑过渡。",
  tags: ["CSS-only", "展开", "动效"],
  createdAt: '2026-12-03',
  implementations: [
    {
      framework: 'react',
      label: 'React',
      files: [
        { path: 'Accordion.tsx', lang: 'tsx', content: reactCode },
        { path: 'Accordion.module.css', lang: 'css', content: reactCss },
      ],
      prompt,
    },
  ],
};
