import type { PatternMeta } from '../../../types';
import reactCode from './code/react.tsx?raw';
import reactCss from './code/NavBar.module.css?raw';
import prompt from './prompts/react.md?raw';

export const meta: PatternMeta = {
  platform: 'mobile',
  category: 'nav',
  slug: "nav-bar",
  title: "顶部 NavBar",
  summary: "沉浸式顶部导航，滚动后显示实底，支持返回和右侧操作。",
  tags: ["导航", "滚动", "沉浸式"],
  createdAt: '2026-12-03',
  implementations: [
    {
      framework: 'react',
      label: 'React',
      files: [
        { path: 'NavBar.tsx', lang: 'tsx', content: reactCode },
        { path: 'NavBar.module.css', lang: 'css', content: reactCss },
      ],
      prompt,
    },
  ],
};
