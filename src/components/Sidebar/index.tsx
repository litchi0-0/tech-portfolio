import { useMemo } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { PLATFORMS } from '../../patterns/categories';
import { filterPatterns, patterns } from '../../patterns';
import type { PatternMeta } from '../../patterns/types';
import { useSiteFilter } from '../../layouts/site-context';
import styles from './Sidebar.module.css';

export function Sidebar({ compact = false }: { compact?: boolean }) {
  const { filter } = useSiteFilter();
  const location = useLocation();
  const q = filter.trim().toLowerCase();

  // 按 platform/category 分组
  const byKey = useMemo(() => {
    const map = new Map<string, PatternMeta[]>();
    for (const p of patterns) {
      const key = `${p.platform}/${p.category}`;
      const arr = map.get(key);
      if (arr) arr.push(p);
      else map.set(key, [p]);
    }
    return map;
  }, []);

  const visible = useMemo(() => (q ? filterPatterns(patterns, q) : null), [q]);

  return (
    <aside className={compact ? styles.compact : styles.sidebar}>
      <nav className={styles.nav} aria-label="条目导航">
        {PLATFORMS.map((platform) => {
          const cats = platform.categories.map((cat) => {
            const all = byKey.get(`${platform.id}/${cat.id}`) ?? [];
            const show = visible ? all.filter((p) => visible.includes(p)) : all;
            return { cat, show };
          });
          const platformCount = cats.reduce((n, c) => n + c.show.length, 0);
          if (visible && platformCount === 0) return null;

          const platformActive = location.pathname.startsWith(`/${platform.id}`);

          return (
            <section key={platform.id} className={styles.platform}>
              <NavLink
                to={`/${platform.id}`}
                className={
                  platformActive ? styles.platformLinkActive : styles.platformLink
                }
              >
                <span>{platform.label}</span>
                <span className={styles.badge}>{platformCount}</span>
              </NavLink>

              {cats.map(({ cat, show }) => {
                if (visible && show.length === 0) return null;
                // 未过滤时仅在当前分类下展开条目；过滤时展开全部命中项
                const expanded =
                  Boolean(visible) ||
                  (platformActive && location.pathname.startsWith(`/${platform.id}/${cat.id}`));
                return (
                  <div key={cat.id} className={styles.cat}>
                    <NavLink
                      to={`/${platform.id}/${cat.id}`}
                      className={({ isActive }) =>
                        isActive && !visible ? styles.catLinkActive : styles.catLink
                      }
                    >
                      <span>{cat.label}</span>
                      <span className={styles.badge}>{show.length}</span>
                    </NavLink>
                    {expanded &&
                      show.map((p) => (
                        <NavLink
                          key={p.slug}
                          to={`/${p.platform}/${p.category}/${p.slug}`}
                          end
                          className={({ isActive }) =>
                            isActive ? styles.itemLinkActive : styles.itemLink
                          }
                        >
                          {p.title}
                        </NavLink>
                      ))}
                  </div>
                );
              })}
            </section>
          );
        })}

        {visible && visible.length === 0 && (
          <p className={styles.empty}>没有匹配「{filter}」的条目</p>
        )}
      </nav>
    </aside>
  );
}
