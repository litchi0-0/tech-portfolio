import type { PatternMeta } from '../../../types';
import reactCode from './code/react.tsx?raw';
import reactCss from './code/SegmentedControl.module.css?raw';
import prompt from './prompts/react.md?raw';

export const meta: PatternMeta = {
  platform: 'mobile',
  category: 'nav',
  slug: "segmented-control",
  title: "分段控件",
  summary: "使用跟随滑块在同一区域内切换三种内容。",
  tags: ["切换", "CSS-only", "选中态"],
  createdAt: '2026-12-03',
  implementations: [
    {
      framework: 'react',
      label: 'React',
      files: [
        { path: 'SegmentedControl.tsx', lang: 'tsx', content: reactCode },
        { path: 'SegmentedControl.module.css', lang: 'css', content: reactCss },
      ],
      prompt,
    },
  ],
};
