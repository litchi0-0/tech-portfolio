import { useEffect, useMemo } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { Empty } from 'antd';
import { filterPatterns, findCategory, findPlatform, isPlatform, patterns } from '../../patterns';
import { useSiteFilter } from '../../layouts/site-context';
import { PatternCard } from '../../components/PatternCard';
import styles from './PatternList.module.css';

export default function PatternList() {
  const { platform, category } = useParams();
  const { filter, setFilter } = useSiteFilter();

  const list = useMemo(() => {
    if (!isPlatform(platform)) return [];
    const base = patterns.filter(
      (p) => p.platform === platform && (!category || p.category === category),
    );
    return filterPatterns(base, filter);
  }, [platform, category, filter]);

  useEffect(() => {
    if (!isPlatform(platform)) return;
    const plat = findPlatform(platform);
    const cat = findCategory(platform, category);
    const parts = [plat?.label, cat?.label].filter(Boolean);
    document.title = parts.length > 0 ? `${parts.join(' / ')} - 实现库` : '实现库';
  }, [platform, category]);

  if (!isPlatform(platform)) return <Navigate to="/" replace />;
  if (category && !findCategory(platform, category)) {
    return <Navigate to={`/${platform}`} replace />;
  }

  const plat = findPlatform(platform);
  const cat = findCategory(platform, category);
  const title = cat ? cat.label : plat?.label ?? '';
  const subtitle = cat ? `${plat?.label} / ${cat.label}` : plat?.label ?? '';

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.subtitle}>
          {subtitle} · {list.length} 个条目
        </p>
      </header>
      {list.length === 0 ? (
        <Empty description={filter ? '没有匹配的条目' : '该分类下还没有条目'} />
      ) : (
        <div className={styles.grid}>
          {list.map((p) => (
            <PatternCard key={p.slug} pattern={p} onTagClick={(tag) => setFilter(tag)} />
          ))}
        </div>
      )}
    </div>
  );
}
