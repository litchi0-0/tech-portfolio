import type { PatternMeta } from '../../../types';
import reactCode from './code/react.tsx?raw';
import reactCss from './code/SidebarDrawer.module.css?raw';
import prompt from './prompts/react.md?raw';

export const meta: PatternMeta = {
  platform: 'web',
  category: 'overlay',
  slug: "sidebar-drawer",
  title: "侧边抽屉",
  summary: "提供内容推入和遮罩覆盖两种侧边抽屉模式。",
  tags: ["遮罩", "键盘", "抽屉"],
  createdAt: '2026-12-03',
  implementations: [
    {
      framework: 'react',
      label: 'React',
      files: [
        { path: 'SidebarDrawer.tsx', lang: 'tsx', content: reactCode },
        { path: 'SidebarDrawer.module.css', lang: 'css', content: reactCss },
      ],
      prompt,
    },
  ],
};
