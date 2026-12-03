import { useId, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import styles from './Tabs.module.css';

const sections = [['概览','最近有 3 条更新。'],['活动','这里展示近期操作记录。'],['设置','这里可查看当前条目的偏好。']];

export default function Tabs() {
  const [active,setActive] = useState(0);
  const id = useId();
  const buttons = useRef<(HTMLButtonElement|null)[]>([]);
  function onKey(e:KeyboardEvent,index:number) {
    const end = sections.length - 1;
    const next = e.key === 'ArrowRight' ? (index + 1) % sections.length : e.key === 'ArrowLeft' ? (index + end) % sections.length : e.key === 'Home' ? 0 : e.key === 'End' ? end : null;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    buttons.current[next]?.focus();
  }
  return (
    <div className={`${styles.root} ${styles.stage}`}>
      <div className={styles.tabs} role="tablist" aria-label="条目导航">
        <div className={styles.line} aria-hidden="true" style={{ transform:`translateX(${active * 100}%)` }} />
        {sections.map(([label],i) => <button key={label} ref={(node) => { buttons.current[i] = node; }} type="button" id={`${id}-tab-${i}`} role="tab" tabIndex={active === i ? 0 : -1} aria-selected={active === i} aria-controls={`${id}-panel-${i}`} onKeyDown={(e) => onKey(e,i)} onClick={() => setActive(i)}>{label}</button>)}
      </div>
      {sections.map(([label,text],i) => <section key={label} role="tabpanel" tabIndex={0} hidden={i !== active} aria-labelledby={`${id}-tab-${i}`} id={`${id}-panel-${i}`} className={styles.panel}><h2>{label}</h2><p>{text}</p></section>)}
    </div>
  );
}
