import type { PatternMeta } from '../../../types';
import reactCode from './code/react.tsx?raw';
import reactCss from './code/PullToRefresh.module.css?raw';
import prompt from './prompts/react.md?raw';

export const meta: PatternMeta = {
  platform: 'mobile',
  category: 'feedback',
  slug: "pull-to-refresh",
  title: "下拉刷新",
  summary: "在列表顶部下拉，过阈值触发刷新并展示加载反馈。",
  tags: ["拖拽", "手势", "加载"],
  createdAt: '2026-12-03',
  implementations: [
    {
      framework: 'react',
      label: 'React',
      files: [
        { path: 'PullToRefresh.tsx', lang: 'tsx', content: reactCode },
        { path: 'PullToRefresh.module.css', lang: 'css', content: reactCss },
      ],
      prompt,
    },
  ],
};
