import type { PatternMeta } from '../../../types';
import reactCode from './code/react.tsx?raw';
import reactCss from './code/BottomSheet.module.css?raw';
import prompt from './prompts/react.md?raw';

export const meta: PatternMeta = {
  platform: 'mobile',
  category: 'overlay',
  slug: "bottom-sheet",
  title: "底部抽屉 BottomSheet",
  summary: "带遮罩的半屏底部抽屉，可拖动关闭或回弹。",
  tags: ["拖拽", "手势", "遮罩"],
  createdAt: '2026-12-03',
  implementations: [
    {
      framework: 'react',
      label: 'React',
      files: [
        { path: 'BottomSheet.tsx', lang: 'tsx', content: reactCode },
        { path: 'BottomSheet.module.css', lang: 'css', content: reactCss },
      ],
      prompt,
    },
  ],
};
