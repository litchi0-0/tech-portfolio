import { useMemo, useState } from 'react';
import { Link, Outlet } from 'react-router-dom';
import { Input } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import { Sidebar } from '../components/Sidebar';
import { SiteContext } from './site-context';
import styles from './SiteLayout.module.css';

export function SiteLayout() {
  const [filter, setFilter] = useState('');
  const ctx = useMemo(() => ({ filter, setFilter }), [filter]);

  return (
    <SiteContext.Provider value={ctx}>
      <div className={styles.layout}>
        <header className={styles.topbar}>
          <Link className={styles.brand} to="/">实现库</Link>
          <Input
            className={styles.search}
            allowClear
            prefix={<SearchOutlined style={{ color: '#6b7280' }} />}
            aria-label="过滤标题或标签"
            placeholder="过滤标题或标签"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          />
        </header>
        <div className={styles.body}>
          <Sidebar />
          <details className={styles.mobileNav}>
            <summary>分类导航</summary>
            <Sidebar compact />
          </details>
          <main className={styles.content}>
            <div className={styles.inner}>
              <Outlet />
            </div>
          </main>
        </div>
      </div>
    </SiteContext.Provider>
  );
}
