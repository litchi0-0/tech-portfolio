import { useRef, useState } from 'react';
import styles from './StickyHeader.module.css';

export default function StickyHeader() {
  const [compact,setCompact] = useState(false);
  const viewport = useRef<HTMLDivElement>(null);
  return (
    <div ref={viewport} className={`${styles.root} ${styles.scroll}`} tabIndex={0} aria-label="可滚动的笔记" onScroll={(e) => setCompact(e.currentTarget.scrollTop >= 32)}>
      <header className={`${styles.header} ${compact ? styles.compact : ''}`}>
        <strong>笔记目录</strong>
        <button type="button" className={styles.button} onClick={() => viewport.current?.scrollTo({top:0})}>回到顶部</button>
      </header>
      <div className={styles.content}>
        <h2>向下滚动试试</h2>
        {Array.from({length:10},(_,i) => <section key={i}><h3>章节 {i + 1}</h3><p>记录、整理并回顾这一段内容。</p></section>)}
      </div>
    </div>
  );
}
