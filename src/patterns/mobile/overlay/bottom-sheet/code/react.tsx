import { useRef, useState } from 'react';
import type { PointerEvent } from 'react';
import styles from './BottomSheet.module.css';

export default function BottomSheet() {
  const [open, setOpen] = useState(false);
  const [offset, setOffset] = useState(0);
  const drag = useRef<{ id:number; y:number } | null>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const dismiss = () => { setOpen(false); setOffset(0); drag.current = null; trigger.current?.focus(); };
  function finish(e: PointerEvent<HTMLDivElement>, cancelled = false) {
    if (drag.current?.id !== e.pointerId) return;
    const close = !cancelled && e.clientY - drag.current.y >= 100;
    drag.current = null;
    setOffset(0);
    if (close) dismiss();
  }
  return (
    <div className={`${styles.root} ${styles.stage}`} onKeyDown={(e) => { if (open && e.key === 'Escape') dismiss(); }}>
      <h2>配送选项</h2>
      <button type="button" ref={trigger} className={styles.button} onClick={() => setOpen(true)}>打开底部抽屉</button>
      {open && <>
        <div className={styles.shade} onClick={dismiss} />
        <section className={styles.sheet} role="dialog" aria-label="配送时间" style={{ transform:`translateY(${offset}px)`, transition:offset ? 'none' : undefined }}>
          <div className={styles.handle} aria-hidden="true"
            onPointerDown={(e) => { if (!e.isPrimary || e.button !== 0) return; drag.current = { id:e.pointerId, y:e.clientY }; e.currentTarget.setPointerCapture(e.pointerId); }}
            onPointerMove={(e) => { if (drag.current?.id === e.pointerId) setOffset(Math.max(0,e.clientY - drag.current.y)); }}
            onPointerUp={(e) => finish(e)} onPointerCancel={(e) => finish(e,true)} onLostPointerCapture={(e) => finish(e,true)}><span /></div>
          <h3>选择配送时间</h3><p>下拉把手、点击遮罩或点完成关闭。</p>
          <button type="button" autoFocus className={styles.button} onClick={dismiss}>完成</button>
        </section>
      </>}
    </div>
  );
}
