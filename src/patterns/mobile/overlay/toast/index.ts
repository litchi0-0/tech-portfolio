import type { PatternMeta } from '../../../types';
import reactCode from './code/react.tsx?raw';
import reactCss from './code/Toast.module.css?raw';
import prompt from './prompts/react.md?raw';

export const meta: PatternMeta = {
  platform: 'mobile',
  category: 'overlay',
  slug: "toast",
  title: "Toast 轻提示",
  summary: "用非阻塞轻提示按队列展示操作反馈，自动消失。",
  tags: ["反馈", "队列", "动效"],
  createdAt: '2026-12-03',
  implementations: [
    {
      framework: 'react',
      label: 'React',
      files: [
        { path: 'Toast.tsx', lang: 'tsx', content: reactCode },
        { path: 'Toast.module.css', lang: 'css', content: reactCss },
      ],
      prompt,
    },
  ],
};
