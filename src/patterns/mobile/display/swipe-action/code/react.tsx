import { useRef, useState } from 'react';
import type { PointerEvent } from 'react';
import styles from './SwipeAction.module.css';

const initial = [{ id:1, text:'拍摄地点' },{ id:2, text:'镜头清单' },{ id:3, text:'行程备忘' }];
const width = 144;

export default function SwipeAction() {
  const [items, setItems] = useState(initial);
  const [open, setOpen] = useState<number | null>(null);
  const [gesture, setGesture] = useState<{ id:number; x:number } | null>(null);
  const drag = useRef<{ id:number; start:number; base:number } | null>(null);
  const finish = (e:PointerEvent<HTMLDivElement>, cancel = false) => {
    const item = drag.current;
    if (!item || !e.isPrimary) return;
    drag.current = null;
    setGesture(null);
    if (cancel) return;
    const dx = e.clientX - item.start;
    setOpen(item.base ? (dx >= 56 ? null : item.id) : (dx <= -56 ? item.id : null));
  };
  return (
    <div className={`${styles.root} ${styles.stage}`}>
      <h2>拍摄清单</h2><p>左滑，或点击更多按钮查看操作。</p>
      <ul className={styles.list}>{items.map((item) => {
        const shown = open === item.id;
        const moving = gesture?.id === item.id;
        const x = moving ? gesture.x : shown ? -width : 0;
        return <li className={styles.row} key={item.id}>
          <div className={styles.actions} inert={!shown}>
            <button type="button" onClick={() => { setItems((list) => [item,...list.filter((x) => x.id !== item.id)]); setOpen(null); }}>置顶</button>
            <button type="button" onClick={() => { setItems((list) => list.filter((x) => x.id !== item.id)); setOpen(null); }}>删除</button>
          </div>
          <div className={styles.face} style={{ transform:`translateX(${x}px)`, transition:moving ? 'none' : undefined }}
            onPointerDown={(e) => {
              if (!e.isPrimary || e.button !== 0 || (e.target as HTMLElement).closest('button')) return;
              drag.current = { id:item.id, start:e.clientX, base:shown ? -width : 0 };
              setGesture({ id:item.id, x:shown ? -width : 0 });
              e.currentTarget.setPointerCapture(e.pointerId);
            }}
            onPointerMove={(e) => { if (drag.current?.id === item.id && e.isPrimary) setGesture({ id:item.id, x:Math.max(-width,Math.min(0,drag.current.base + e.clientX - drag.current.start)) }); }}
            onPointerUp={(e) => finish(e)} onPointerCancel={(e) => finish(e,true)} onLostPointerCapture={(e) => finish(e,true)}>
            {item.text}<button type="button" aria-expanded={shown} aria-label={`${item.text}的更多操作`} onClick={() => setOpen(shown ? null : item.id)}>⋯</button>
          </div>
        </li>;
      })}</ul>
      {!items.length && <p>清单已清空。</p>}
    </div>
  );
}
