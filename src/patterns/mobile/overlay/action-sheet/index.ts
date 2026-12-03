import type { PatternMeta } from '../../../types';
import reactCode from './code/react.tsx?raw';
import reactCss from './code/ActionSheet.module.css?raw';
import prompt from './prompts/react.md?raw';

export const meta: PatternMeta = {
  platform: 'mobile',
  category: 'overlay',
  slug: "action-sheet",
  title: "ActionSheet",
  summary: "从底部上滑呈现操作列表，选择或取消后收起。",
  tags: ["上滑", "遮罩", "操作菜单"],
  createdAt: '2026-12-03',
  implementations: [
    {
      framework: 'react',
      label: 'React',
      files: [
        { path: 'ActionSheet.tsx', lang: 'tsx', content: reactCode },
        { path: 'ActionSheet.module.css', lang: 'css', content: reactCss },
      ],
      prompt,
    },
  ],
};
