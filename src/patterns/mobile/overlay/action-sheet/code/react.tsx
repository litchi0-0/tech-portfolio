import { useRef, useState } from 'react';
import styles from './ActionSheet.module.css';

const actions = ['复制链接','收藏条目','分享条目'];

export default function ActionSheet() {
  const [open, setOpen] = useState(false);
  const [result, setResult] = useState('尚未选择');
  const trigger = useRef<HTMLButtonElement>(null);
  const close = () => { setOpen(false); trigger.current?.focus(); };
  return (
    <div className={`${styles.root} ${styles.stage}`} onKeyDown={(e) => { if (open && e.key === 'Escape') close(); }}>
      <h2>条目操作</h2>
      <button type="button" ref={trigger} className={styles.button} onClick={() => setOpen(true)}>打开操作菜单</button>
      <p aria-live="polite">{result}</p>
      {open && <div className={styles.overlay}>
        <div className={styles.shade} onClick={close} />
        <section className={styles.sheet} role="dialog" aria-label="更多操作">
          <h3>更多操作</h3>
          {actions.map((label, index) => <button type="button" key={label} autoFocus={!index} onClick={() => { setResult(`已选择：${label}`); close(); }}>{label}</button>)}
          <button type="button" className={styles.cancel} onClick={close}>取消</button>
        </section>
      </div>}
    </div>
  );
}
