import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import styles from './DemoFrame.module.css';

/** 手机壳 375×812，容器不够宽时 transform: scale() 等比缩放。 */
export function PhoneFrame({ children }: { children: ReactNode }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const update = () => {
      const base = 375;
      setScale(Math.min(1, el.clientWidth / base));
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={wrapRef} className={styles.phoneWrap} style={{ height: 812 * scale }}>
      <div className={styles.phone} style={{ transform: `scale(${scale})` }}>
        <span className={styles.notch} aria-hidden="true" />
        <div className={styles.screen}>{children}</div>
      </div>
    </div>
  );
}

/** 桌面演示框：浏览器 chrome 样式。 */
export function DesktopFrame({ children }: { children: ReactNode }) {
  return (
    <div className={styles.desktop}>
      <div className={styles.desktopBar}>
        <i className={styles.dot} />
        <i className={styles.dot} />
        <i className={styles.dot} />
      </div>
      <div className={styles.desktopBody}>{children}</div>
    </div>
  );
}

interface DemoFrameProps {
  type?: 'phone' | 'desktop';
  children: ReactNode;
}

export function DemoFrame({ type = 'phone', children }: DemoFrameProps) {
  if (type === 'desktop') return <DesktopFrame>{children}</DesktopFrame>;
  return <PhoneFrame>{children}</PhoneFrame>;
}
