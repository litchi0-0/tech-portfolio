import type { PatternMeta } from '../../../types';
import reactCode from './code/react.tsx?raw';
import reactCss from './code/Modal.module.css?raw';
import prompt from './prompts/react.md?raw';

export const meta: PatternMeta = {
  platform: 'web',
  category: 'overlay',
  slug: "modal",
  title: "模态框",
  summary: "带遮罩与关闭动画的模态框，打开后管理键盘焦点。",
  tags: ["键盘", "遮罩", "焦点"],
  createdAt: '2026-12-03',
  implementations: [
    {
      framework: 'react',
      label: 'React',
      files: [
        { path: 'Modal.tsx', lang: 'tsx', content: reactCode },
        { path: 'Modal.module.css', lang: 'css', content: reactCss },
      ],
      prompt,
    },
  ],
};
