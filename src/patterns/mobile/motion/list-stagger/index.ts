import type { PatternMeta } from '../../../types';
import reactCode from './code/react.tsx?raw';
import reactCss from './code/ListStagger.module.css?raw';
import prompt from './prompts/react.md?raw';

export const meta: PatternMeta = {
  platform: 'mobile',
  category: 'motion',
  slug: "list-stagger",
  title: "列表渐入动效",
  summary: "让列表项按固定间隔依次淡入并从下方归位。",
  tags: ["CSS-only", "渐入", "动效"],
  createdAt: '2026-12-03',
  implementations: [
    {
      framework: 'react',
      label: 'React',
      files: [
        { path: 'ListStagger.tsx', lang: 'tsx', content: reactCode },
        { path: 'ListStagger.module.css', lang: 'css', content: reactCss },
      ],
      prompt,
    },
  ],
};
