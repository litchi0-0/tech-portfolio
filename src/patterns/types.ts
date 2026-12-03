export type Platform = 'mobile' | 'web';
export type Framework = 'react' | 'miniprogram' | 'flutter' | (string & {});

export interface CodeFile {
  /** 展示用文件名，如 'BottomTabBar.tsx' */
  path: string;
  lang: 'tsx' | 'css' | 'wxml' | 'wxss' | 'js' | 'dart';
  content: string;
}

export interface Implementation {
  framework: Framework;
  /** 展示名，如 'React' | '小程序' | 'Flutter' */
  label: string;
  /** 按文件分段复制 */
  files: CodeFile[];
  /** 三段式提示词 */
  prompt: string;
}

export interface PatternMeta {
  platform: Platform;
  /** 'nav' | 'overlay' | 'display' | 'motion' | 'feedback' */
  category: string;
  /** kebab-case，全局唯一 */
  slug: string;
  title: string;
  /** 一句话说明，≤ 60 字 */
  summary: string;
  tags: string[];
  /** 参考来源（URL 或描述） */
  source?: string;
  /** 'YYYY-MM-DD' */
  createdAt: string;
  implementations: Implementation[];
}

export const countKey = (m: PatternMeta, fw: Framework) =>
  `${m.platform}.${m.category}.${m.slug}.${fw}`;
