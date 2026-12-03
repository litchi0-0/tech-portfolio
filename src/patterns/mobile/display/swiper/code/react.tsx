import { useEffect, useRef, useState } from 'react';
import type { PointerEvent } from 'react';
import styles from './Swiper.module.css';

const slides = ['城市漫步','周末远足','海边散步'];
const wrap = (index:number) => (index + slides.length) % slides.length;

export default function Swiper() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [dragging, setDragging] = useState(false);
  const [offset, setOffset] = useState(0);
  const start = useRef<number | null>(null);
  useEffect(() => {
    if (!playing || dragging) return;
    const timer = setInterval(() => setActive((i) => wrap(i + 1)),4000);
    return () => clearInterval(timer);
  },[playing,dragging]);
  const finish = (e:PointerEvent<HTMLDivElement>, cancelled = false) => {
    if (start.current === null) return;
    const distance = e.clientX - start.current;
    start.current = null;
    setDragging(false);
    setOffset(0);
    if (!cancelled && Math.abs(distance) >= 48) setActive((i) => wrap(i + (distance < 0 ? 1 : -1)));
  };
  return (
    <div className={`${styles.root} ${styles.stage}`}>
      <h2>周末灵感</h2>
      <div className={styles.viewport}
        onPointerDown={(e) => { if (!e.isPrimary || e.button !== 0) return; start.current = e.clientX; setDragging(true); e.currentTarget.setPointerCapture(e.pointerId); }}
        onPointerMove={(e) => { if (e.isPrimary && start.current !== null) setOffset(Math.max(-120, Math.min(120,e.clientX - start.current))); }}
        onPointerUp={(e) => { if (e.isPrimary) finish(e); }} onPointerCancel={(e) => finish(e,true)} onLostPointerCapture={(e) => finish(e,true)}>
        <div className={styles.track} style={{ transform:`translateX(calc(${-100 * active}% + ${offset}px))`, transition:dragging ? 'none' : undefined }}>
          {slides.map((title,i) => <div key={title} className={styles.slide} aria-hidden={i !== active}><span>0{i + 1}</span><h3>{title}</h3></div>)}
        </div>
      </div>
      <div className={styles.controls}>
        <div className={styles.dots} role="group" aria-label="选择轮播页">{slides.map((title,i) => <button type="button" key={title} aria-label={title} aria-current={i === active ? 'true' : undefined} onClick={() => setActive(i)}><span /></button>)}</div>
        <button className={styles.button} type="button" onClick={() => setPlaying(!playing)}>{playing ? '暂停' : '播放'}</button>
      </div>
    </div>
  );
}
