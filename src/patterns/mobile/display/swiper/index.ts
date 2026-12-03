import type { PatternMeta } from '../../../types';
import reactCode from './code/react.tsx?raw';
import reactCss from './code/Swiper.module.css?raw';
import prompt from './prompts/react.md?raw';

export const meta: PatternMeta = {
  platform: 'mobile',
  category: 'display',
  slug: "swiper",
  title: "轮播 Swiper",
  summary: "支持触摸和鼠标拖动的轮播，提供指示点与定时播放。",
  tags: ["手势", "拖拽", "轮播"],
  createdAt: '2026-12-03',
  implementations: [
    {
      framework: 'react',
      label: 'React',
      files: [
        { path: 'Swiper.tsx', lang: 'tsx', content: reactCode },
        { path: 'Swiper.module.css', lang: 'css', content: reactCss },
      ],
      prompt,
    },
  ],
};
