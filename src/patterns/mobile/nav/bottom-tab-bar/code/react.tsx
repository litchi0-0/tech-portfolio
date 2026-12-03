import { useState } from 'react';
import type { ReactNode } from 'react';
import styles from './BottomTabBar.module.css';

function HomeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 11.2 12 4l9 7.2" />
      <path d="M5.5 9.8V20h13V9.8" />
      <path d="M10 20v-5h4v5" />
    </svg>
  );
}

function CompassIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="m15.5 8.5-2 5-5 2 2-5 5-2z" />
    </svg>
  );
}

function BellIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 9a6 6 0 1 0-12 0c0 5-2 6-2 6h16s-2-1-2-6" />
      <path d="M10.3 19a2 2 0 0 0 3.4 0" />
    </svg>
  );
}

function UserIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="8" r="4" />
      <path d="M4.5 20a7.5 7.5 0 0 1 15 0" />
    </svg>
  );
}

interface TabItem {
  key: string;
  label: string;
  icon: ReactNode;
  badge?: number;
}

const TABS: TabItem[] = [
  { key: 'home', label: '首页', icon: <HomeIcon /> },
  { key: 'discover', label: '发现', icon: <CompassIcon /> },
  { key: 'message', label: '消息', icon: <BellIcon />, badge: 8 },
  { key: 'me', label: '我的', icon: <UserIcon /> },
];

export interface BottomTabBarProps {
  /** 初始选中项 key */
  defaultValue?: string;
  /** 选中项变化回调 */
  onChange?: (key: string) => void;
}

/** 移动端底部 TabBar：图标 + 文字、选中态、数字徽标。 */
export default function BottomTabBar({ defaultValue = 'home', onChange }: BottomTabBarProps) {
  const [active, setActive] = useState(defaultValue);

  return (
    <nav className={styles.tabBar} aria-label="主导航">
      {TABS.map((tab) => {
        const isActive = tab.key === active;
        return (
          <button
            key={tab.key}
            type="button"
            className={isActive ? styles.itemActive : styles.item}
            aria-current={isActive ? 'page' : undefined}
            onClick={() => {
              setActive(tab.key);
              onChange?.(tab.key);
            }}
          >
            <span className={styles.iconWrap}>
              <span className={styles.icon}>{tab.icon}</span>
              {typeof tab.badge === 'number' && tab.badge > 0 && (
                <i className={styles.badge}>{tab.badge > 99 ? '99+' : tab.badge}</i>
              )}
            </span>
            <span className={styles.label}>{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
