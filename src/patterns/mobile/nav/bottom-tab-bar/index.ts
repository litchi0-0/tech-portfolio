import type { PatternMeta } from '../../../types';
import reactCode from './code/react.tsx?raw';
import reactCss from './code/BottomTabBar.module.css?raw';
import prompt from './prompts/react.md?raw';

export const meta: PatternMeta = {
  platform: 'mobile',
  category: 'nav',
  slug: 'bottom-tab-bar',
  title: '底部 TabBar',
  summary: '移动端底部标签栏，图标加文字，支持选中态与数字徽标。',
  tags: ['TabBar', '选中态', '徽标'],
  source: 'iOS Human Interface Guidelines · Tab Bar',
  createdAt: '2026-12-03',
  implementations: [
    {
      framework: 'react',
      label: 'React',
      files: [
        { path: 'BottomTabBar.tsx', lang: 'tsx', content: reactCode },
        { path: 'BottomTabBar.module.css', lang: 'css', content: reactCss },
      ],
      prompt,
    },
  ],
};
