import { useRef, useState } from 'react';
import styles from './VirtualList.module.css';

const count = 10_000;
const rowHeight = 36;
const viewportHeight = 288;
const overscan = 4;

export default function VirtualList() {
  const [top,setTop] = useState(0);
  const viewport = useRef<HTMLDivElement>(null);
  const first = Math.floor(top / rowHeight);
  const start = Math.max(0,first - overscan);
  const end = Math.min(count,Math.ceil((top + viewportHeight) / rowHeight) + overscan);
  return (
    <div className={`${styles.root} ${styles.stage}`}>
      <div className={styles.head}><h2>一万条记录</h2><button className={styles.button} type="button" onClick={() => viewport.current?.scrollTo({top:count * rowHeight})}>跳到末尾</button></div>
      <p>当前渲染 {end - start} 行 / 共 {count} 行</p>
      <div className={styles.viewport} ref={viewport} tabIndex={0} aria-label="记录列表滚动区域" style={{ height:viewportHeight }} onScroll={(e) => setTop(e.currentTarget.scrollTop)}>
        <div role="list" aria-label="记录列表" className={styles.spacer} style={{ height:count * rowHeight }}>
          <div className={styles.window} style={{ transform:`translateY(${start * rowHeight}px)` }}>
            {Array.from({length:end-start},(_,offset) => { const row = start + offset + 1; return <div key={row} role="listitem" aria-posinset={row} aria-setsize={count} style={{ height:rowHeight }}>记录 {row}</div>; })}
          </div>
        </div>
      </div>
    </div>
  );
}
