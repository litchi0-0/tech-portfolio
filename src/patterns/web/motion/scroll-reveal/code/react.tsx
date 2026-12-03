import { useEffect, useRef, useState } from 'react';
import styles from './ScrollReveal.module.css';

const titles = ['观察界面','找到规律','抽出最小实现','验证交互','整理代码','归档示例'];

export default function ScrollReveal() {
  const viewport = useRef<HTMLDivElement>(null);
  const [run,setRun] = useState(0);
  useEffect(() => {
    const root = viewport.current;
    if (!root) return;
    const items = root.querySelectorAll<HTMLElement>('[data-reveal]');
    const observer = new IntersectionObserver((entries) => {
      for (const {target,intersectionRatio} of entries) {
        if (intersectionRatio < 0.2) continue;
        (target as HTMLElement).dataset.reveal = 'shown';
        observer.unobserve(target);
      }
    },{root,threshold:0.2});
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  },[run]);
  return (
    <div className={`${styles.root} ${styles.stage}`}>
      <header><h2>从观察到归档</h2><button className={styles.button} type="button" onClick={() => { viewport.current?.scrollTo({top:0}); setRun((n) => n+1); }}>重播</button></header>
      <div ref={viewport} className={styles.scroll} tabIndex={0} aria-label="滚动查看各步骤">
        <ol key={run}>{titles.map((title) => <li key={title} data-reveal="pending"><h3>{title}</h3><p>滚动到这里，内容随进入视口渐入。</p></li>)}</ol>
      </div>
    </div>
  );
}
