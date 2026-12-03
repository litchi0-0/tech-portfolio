import { useEffect, useId, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import styles from './Modal.module.css';

export default function Modal() {
  const [phase,setPhase] = useState<'idle'|'open'|'closing'>('idle');
  const [saved,setSaved] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const cancel = useRef<HTMLButtonElement>(null);
  const confirm = useRef<HTMLButtonElement>(null);
  const heading = useId();
  useEffect(() => {
    if (phase === 'open') cancel.current?.focus();
    if (phase !== 'closing') return;
    const delay = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 180;
    const timer = setTimeout(() => { setPhase('idle'); requestAnimationFrame(() => trigger.current?.focus()); },delay);
    return () => clearTimeout(timer);
  },[phase]);
  const close = () => setPhase((state) => state === 'open' ? 'closing' : state);
  function keys(e:KeyboardEvent) {
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); }
    if (e.key !== 'Tab') return;
    if (e.shiftKey && e.target === cancel.current) { e.preventDefault(); confirm.current?.focus(); }
    if (!e.shiftKey && e.target === confirm.current) { e.preventDefault(); cancel.current?.focus(); }
  }
  return (
    <div className={`${styles.root} ${styles.stage}`}>
      <div inert={phase !== 'idle'}><h2>条目设置</h2>
        <button ref={trigger} className={styles.button} type="button" onClick={() => setPhase('open')}>打开模态框</button>
        <p role="status">{saved && '更改已确认。'}</p>
      </div>
      {phase !== 'idle' && <div className={styles.overlay} data-closing={phase === 'closing'} onKeyDown={keys}>
        <div className={styles.shade} onClick={close} />
        <section className={styles.dialog} role="dialog" aria-modal="true" aria-labelledby={heading}>
          <h3 id={heading}>确认更改</h3><p>保存后，新设置将立即生效。</p>
          <footer>
            <button ref={cancel} className={styles.button} type="button" onClick={close}>取消</button>
            <button ref={confirm} className={styles.button} type="button" onClick={() => { if (phase === 'open') { setSaved(true); close(); } }}>确认</button>
          </footer>
        </section>
      </div>}
    </div>
  );
}
