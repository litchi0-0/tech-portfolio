import { useEffect, useMemo } from 'react';
import { countKey, patterns } from '../../patterns';
import type { PatternMeta } from '../../patterns/types';
import { readCount, totalCopies, useCounts } from '../../hooks/useCounts';
import { useSiteFilter } from '../../layouts/site-context';
import { filterPatterns } from '../../patterns';
import { PatternCard } from '../../components/PatternCard';
import { Empty } from 'antd';
import styles from './Home.module.css';

function Section({
  title,
  list,
  onTagClick,
}: {
  title: string;
  list: PatternMeta[];
  onTagClick?: (tag: string) => void;
}) {
  if (list.length === 0) return null;
  return (
    <section className={styles.section}>
      <h2 className={styles.sectionTitle}>{title}</h2>
      <div className={styles.grid}>
        {list.map((p) => (
          <PatternCard key={p.slug} pattern={p} onTagClick={onTagClick} />
        ))}
      </div>
    </section>
  );
}

export default function Home() {
  const { filter, setFilter } = useSiteFilter();

  useEffect(() => {
    document.title = '实现库';
  }, []);

  const implCount = useMemo(
    () => patterns.reduce((n, p) => n + p.implementations.length, 0),
    [],
  );

  // 复制最多 5
  const allKeys = useMemo(
    () =>
      patterns.map((p) => {
        const impl = p.implementations[0];
        return impl ? countKey(p, impl.framework) : '';
      }),
    [],
  );
  const map = useCounts(allKeys);

  const recent = useMemo(() => patterns.slice(0, 5), []);

  const top = useMemo(() => {
    const withCopies = patterns.map((p) => {
      const impl = p.implementations[0];
      const key = impl ? countKey(p, impl.framework) : '';
      const copies = key ? totalCopies(readCount(map, key)) : 0;
      return { p, copies };
    });
    return withCopies
      .sort((a, b) => b.copies - a.copies || a.p.title.localeCompare(b.p.title))
      .slice(0, 5)
      .map((x) => x.p);
  }, [map]);

  const matched = useMemo(() => filterPatterns(patterns, filter), [filter]);

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <h1 className={styles.title}>实现库</h1>
        <p className={styles.desc}>
          按平台 → 分类组织的 UI 展示形式速查：页面里真实运行的演示、一键复制的最小代码、可直接投喂 AI 的提示词。
        </p>
        <p className={styles.stats}>
          {patterns.length} 个条目 · {implCount} 个实现
        </p>
      </section>

      {filter.trim() ? (
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>「{filter}」的搜索结果（{matched.length}）</h2>
          {matched.length === 0 ? (
            <Empty description="没有匹配的条目" />
          ) : (
            <div className={styles.grid}>
              {matched.map((p) => (
                <PatternCard
                  key={p.slug}
                  pattern={p}
                  onTagClick={(tag) => setFilter(tag)}
                />
              ))}
            </div>
          )}
        </section>
      ) : (
        <>
          <Section
            title="最近新增"
            list={recent}
            onTagClick={(tag) => setFilter(tag)}
          />
          <Section
            title="复制最多"
            list={top}
            onTagClick={(tag) => setFilter(tag)}
          />
        </>
      )}
    </div>
  );
}
