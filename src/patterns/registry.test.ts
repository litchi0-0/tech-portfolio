import { describe, expect, it } from 'vitest';
import { countKey, patterns } from './index';
import { PLATFORMS } from './categories';

const KEBAB = /^[a-z0-9]+(-[a-z0-9]+)*$/;
// 与后端约定的 key 正则（plan-v1 §8）
const KEY_RE = /^(mobile|web)\.[a-z0-9-]+\.[a-z0-9-]+\.[a-z0-9-]+$/;

describe('pattern registry', () => {
  it('slug 全局唯一且为 kebab-case', () => {
    const slugs = patterns.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) {
      expect(slug).toMatch(KEBAB);
    }
  });

  it('计数 key 唯一且符合后端正则', () => {
    const keys = patterns.flatMap((p) => p.implementations.map((impl) => countKey(p, impl.framework)));
    expect(new Set(keys).size).toBe(keys.length);
    for (const key of keys) {
      expect(key).toMatch(KEY_RE);
      expect(key.length).toBeLessThanOrEqual(128);
    }
  });

  it('平台与分类都在 categories.ts 中存在', () => {
    expect(patterns.length).toBeGreaterThan(0);
    for (const p of patterns) {
      const platform = PLATFORMS.find((pl) => pl.id === p.platform);
      expect(platform, `平台 ${p.platform} 未定义`).toBeDefined();
      const category = platform?.categories.find((c) => c.id === p.category);
      expect(category, `分类 ${p.platform}/${p.category} 未定义`).toBeDefined();
    }
  });

  it('每个实现至少 1 个文件、文件内容非空、提示词非空', () => {
    for (const p of patterns) {
      expect(p.implementations.length).toBeGreaterThan(0);
      for (const impl of p.implementations) {
        expect(impl.files.length).toBeGreaterThan(0);
        expect(impl.prompt.trim().length).toBeGreaterThan(0);
        for (const file of impl.files) {
          expect(file.content.trim().length, `${p.slug} 的 ${file.path} 为空`).toBeGreaterThan(0);
        }
      }
    }
  });

  it('提示词包含三段式标题', () => {
    for (const p of patterns) {
      for (const impl of p.implementations) {
        expect(impl.prompt.match(/^## .+$/gm)).toEqual(['## 目标', '## 约束', '## 验收']);
        const body = impl.prompt.replace(/^## .+$/gm, '').trim();
        expect([...body].length).toBeLessThanOrEqual(150);
      }
    }
  });

  it('summary 不超过 60 字', () => {
    for (const p of patterns) {
      expect([...p.summary].length).toBeLessThanOrEqual(60);
    }
  });
});
