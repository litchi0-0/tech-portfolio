import { useState } from 'react';
import styles from './SegmentedControl.module.css';

const options = [{ label:'全部', text:'显示所有笔记' }, { label:'收藏', text:'只显示收藏的笔记' }, { label:'草稿', text:'只显示未发布的草稿' }];

export default function SegmentedControl() {
  const [active, setActive] = useState(0);
  return (
    <div className={`${styles.root} ${styles.page}`}>
      <h2>我的笔记</h2>
      <div className={styles.track} role="group" aria-label="笔记类型">
        <span aria-hidden="true" className={styles.thumb} style={{ transform:`translateX(${100 * active}%)` }} />
        {options.map(({ label }, i) => <button type="button" key={label} aria-pressed={active === i} onClick={() => setActive(i)}>{label}</button>)}
      </div>
      <p className={styles.content} aria-live="polite">{options[active].text}</p>
    </div>
  );
}
