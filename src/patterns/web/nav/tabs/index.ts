import type { PatternMeta } from '../../../types';
import reactCode from './code/react.tsx?raw';
import reactCss from './code/Tabs.module.css?raw';
import prompt from './prompts/react.md?raw';

export const meta: PatternMeta = {
  platform: 'web',
  category: 'nav',
  slug: "tabs",
  title: "Tabs 选项卡",
  summary: "提供滑动指示条与方向键导航的选项卡。",
  tags: ["键盘", "切换", "选中态"],
  createdAt: '2026-12-03',
  implementations: [
    {
      framework: 'react',
      label: 'React',
      files: [
        { path: 'Tabs.tsx', lang: 'tsx', content: reactCode },
        { path: 'Tabs.module.css', lang: 'css', content: reactCss },
      ],
      prompt,
    },
  ],
};
