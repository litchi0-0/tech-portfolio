import { useId, useState } from 'react';
import styles from './Accordion.module.css';

const items = [['如何新增条目？','先运行脚手架生成目录，再补充演示、代码和提示词。'],['如何复制单个文件？','在代码区切到对应文件，再点击复制。'],['计数不可用怎么办？','计数区会静默降级，不影响试玩和复制。']];

export default function Accordion() {
  const [open,setOpen] = useState<number|null>(0);
  const id = useId();
  return (
    <div className={`${styles.root} ${styles.stage}`}>
      <h2>使用说明</h2>
      {items.map(([title,body],i) => {
        const expanded = open === i;
        return <section key={title} className={styles.item}>
          <h3><button type="button" aria-expanded={expanded} id={`${id}-title-${i}`} aria-controls={`${id}-answer-${i}`} onClick={() => setOpen(expanded ? null : i)}>{title}<span aria-hidden="true">{expanded ? '−' : '+'}</span></button></h3>
          <div className={styles.grid} data-open={expanded} role="region" inert={!expanded} aria-labelledby={`${id}-title-${i}`} id={`${id}-answer-${i}`}><div><p>{body}</p></div></div>
        </section>;
      })}
    </div>
  );
}
