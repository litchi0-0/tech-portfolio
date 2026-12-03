import type { Platform } from './types';

export interface CategoryDef {
  id: string;
  label: string;
}

export interface PlatformDef {
  id: Platform;
  label: string;
  categories: CategoryDef[];
}

/** §3 分类树 */
export const PLATFORMS: PlatformDef[] = [
  {
    id: 'mobile',
    label: '移动端',
    categories: [
      { id: 'nav', label: '导航' },
      { id: 'overlay', label: '容器与浮层' },
      { id: 'display', label: '数据展示' },
      { id: 'motion', label: '动效' },
      { id: 'feedback', label: '反馈与加载' },
    ],
  },
  {
    id: 'web',
    label: 'Web',
    categories: [
      { id: 'nav', label: '导航' },
      { id: 'overlay', label: '容器与浮层' },
      { id: 'display', label: '数据展示' },
      { id: 'motion', label: '动效' },
    ],
  },
];

export function isPlatform(value: string | undefined): value is Platform {
  return value === 'mobile' || value === 'web';
}

export function findPlatform(id: string | undefined): PlatformDef | undefined {
  return PLATFORMS.find((p) => p.id === id);
}

export function findCategory(
  platformId: string | undefined,
  categoryId: string | undefined,
): CategoryDef | undefined {
  return findPlatform(platformId)?.categories.find((c) => c.id === categoryId);
}
