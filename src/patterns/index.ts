import type { PatternMeta } from './types';

// 自动收集 src/patterns/<platform>/<category>/<slug>/index.ts
const modules = import.meta.glob('./*/*/*/index.ts', { eager: true }) as Record<
  string,
  { meta: PatternMeta }
>;

/** 全部条目，按创建时间倒序（同日按标题） */
export const patterns: PatternMeta[] = Object.values(modules)
  .map((mod) => mod.meta)
  .sort((a, b) => b.createdAt.localeCompare(a.createdAt) || a.title.localeCompare(b.title));

export function getPattern(
  platform: string | undefined,
  category: string | undefined,
  slug: string | undefined,
): PatternMeta | undefined {
  if (!platform || !category || !slug) return undefined;
  return patterns.find(
    (p) => p.platform === platform && p.category === category && p.slug === slug,
  );
}

/** 按标题 / 摘要 / 标签过滤 */
export function filterPatterns(list: PatternMeta[], query: string): PatternMeta[] {
  const q = query.trim().toLowerCase();
  if (!q) return list;
  return list.filter(
    (p) =>
      p.title.toLowerCase().includes(q) ||
      p.summary.toLowerCase().includes(q) ||
      p.tags.some((t) => t.toLowerCase().includes(q)),
  );
}

export { countKey } from './types';
export type { PatternMeta, Implementation, CodeFile, Platform, Framework } from './types';
export { PLATFORMS, isPlatform, findPlatform, findCategory } from './categories';
