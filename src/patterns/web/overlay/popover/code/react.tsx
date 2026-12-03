import { useEffect, useId, useRef, useState } from 'react';
import styles from './Popover.module.css';

export default function Popover() {
  const [open,setOpen] = useState(false);
  const [above,setAbove] = useState(false);
  const [result,setResult] = useState('');
  const stage = useRef<HTMLDivElement>(null);
  const anchor = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const panel = useId();
  const tip = useId();
  useEffect(() => {
    if (!open || !stage.current || !anchor.current) return;
    const root = stage.current;
    const target = anchor.current;
    const place = () => setAbove(root.getBoundingClientRect().bottom - target.getBoundingClientRect().bottom < 118);
    const ro = new ResizeObserver(place);
    ro.observe(root); ro.observe(target); place();
    const outside = (event:PointerEvent) => { if (event.target instanceof Node && !target.contains(event.target)) setOpen(false); };
    document.addEventListener('pointerdown',outside);
    return () => { ro.disconnect(); document.removeEventListener('pointerdown',outside); };
  },[open]);
  const close = () => { setOpen(false); trigger.current?.focus(); };
  return (
    <div ref={stage} className={`${styles.root} ${styles.stage}`} onKeyDown={(e) => { if (open && e.key === 'Escape') { e.stopPropagation(); close(); } }}>
      <h2>锚点浮层</h2>
      <div className={styles.hint}><button className={styles.button} type="button" aria-describedby={tip}>查看提示</button><span id={tip} role="tooltip" className={styles.tooltip}>悬停或聚焦触发提示。</span></div>
      <p role="status">{result}</p>
      <div ref={anchor} className={styles.anchor}>
        <button ref={trigger} className={styles.button} type="button" aria-expanded={open} aria-controls={open ? panel : undefined} onClick={() => {
          if (stage.current && anchor.current) setAbove(stage.current.getBoundingClientRect().bottom - anchor.current.getBoundingClientRect().bottom < 118);
          setOpen(!open);
        }}>打开浮层</button>
        {open && <div className={styles.popup} data-above={above} id={panel} role="group" aria-label="条目操作">
          {['收藏','归档'].map((item) => <button type="button" className={styles.button} key={item} onClick={() => { setResult(`已${item}`); close(); }}>{item}</button>)}
        </div>}
      </div>
    </div>
  );
}
