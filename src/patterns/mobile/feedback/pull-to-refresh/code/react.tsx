import { useEffect, useRef, useState } from 'react';
import type { PointerEvent } from 'react';
import styles from './PullToRefresh.module.css';

export default function PullToRefresh() {
  const [distance,setDistance] = useState(0);
  const [loading,setLoading] = useState(false);
  const [version,setVersion] = useState(0);
  const start = useRef<number | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current),[]);
  const refresh = () => {
    if (timer.current !== undefined) return;
    setLoading(true);
    timer.current = setTimeout(() => { timer.current = undefined; setVersion((v) => v + 1); setLoading(false); },850);
  };
  function finish(e:PointerEvent<HTMLDivElement>,cancelled=false) {
    if (start.current === null || !e.isPrimary) return;
    if (!cancelled && (e.clientY - start.current) * 0.55 >= 64) refresh();
    start.current = null;
    setDistance(0);
  }
  return (
    <div className={`${styles.root} ${styles.stage}`}>
      <div className={styles.heading}><h2>最新动态</h2><button type="button" className={styles.button} disabled={loading} onClick={refresh}>刷新</button></div>
      <div className={styles.list} aria-busy={loading}>
        <div className={styles.handle}
          onPointerDown={(e) => { if (!e.isPrimary || e.button !== 0 || loading || e.currentTarget.parentElement?.scrollTop !== 0) return; start.current = e.clientY; e.currentTarget.setPointerCapture(e.pointerId); }}
          onPointerMove={(e) => { if (e.isPrimary && start.current !== null) setDistance(Math.max(0, Math.min(100,(e.clientY - start.current)*0.55))); }}
          onPointerUp={(e) => finish(e)} onPointerCancel={(e) => finish(e,true)} onLostPointerCapture={(e) => finish(e,true)}>
          <span role="status">{loading ? '正在刷新…' : distance >= 64 ? '松手刷新' : '在此下拉刷新'}</span>
        </div>
        <div style={{ transform:`translateY(${loading ? 44 : distance}px)`, transition:distance ? 'none' : undefined }} className={styles.items}>
          {!!version && <p className={styles.newItem}>新动态 · 第 {version} 次刷新</p>}
          {Array.from({length:14},(_,i) => <p key={i}>动态记录 {i + 1}</p>)}
        </div>
      </div>
    </div>
  );
}
