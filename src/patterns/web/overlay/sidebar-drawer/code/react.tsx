import { useRef, useState } from 'react';
import styles from './SidebarDrawer.module.css';

export default function SidebarDrawer() {
  const [mode,setMode] = useState<'push'|'overlay'>('overlay');
  const [open,setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const close = () => { setOpen(false); requestAnimationFrame(() => trigger.current?.focus()); };
  return (
    <div className={`${styles.root} ${styles.stage}`} onKeyDown={(e) => { if (open && e.key === 'Escape') { e.stopPropagation(); close(); } }}>
      <div className={styles.content} inert={open && mode === 'overlay'} data-pushed={open && mode === 'push'}>
        <h2>资料库</h2>
        <fieldset className={styles.modes}><legend>打开方式</legend>
          <button type="button" className={styles.button} aria-pressed={mode === 'overlay'} onClick={() => setMode('overlay')}>覆盖</button>
          <button type="button" className={styles.button} aria-pressed={mode === 'push'} onClick={() => setMode('push')}>推入</button>
        </fieldset>
        <button type="button" className={styles.button} ref={trigger} aria-expanded={open} onClick={() => setOpen(!open)}>打开侧边抽屉</button>
        <p>观察内容区域是否随抽屉移动。</p>
      </div>
      {open && mode === 'overlay' && <div className={styles.shade} onClick={close} />}
      <aside className={styles.drawer} aria-label="资料分类" data-open={open} inert={!open}>
        <h3>资料分类</h3><ul><li>全部资料</li><li>最近打开</li><li>已收藏</li></ul>
        {open && <button type="button" autoFocus className={styles.button} onClick={close}>关闭抽屉</button>}
      </aside>
    </div>
  );
}
