import { useState } from 'react';
import styles from './ListStagger.module.css';

const steps = ['整理素材','确定顺序','撰写说明','预览条目','发布条目'];

export default function ListStagger() {
  const [run, setRun] = useState(0);
  return (
    <div className={`${styles.root} ${styles.stage}`}>
      <h2>发布流程</h2>
      <button className={styles.button} type="button" onClick={() => setRun((i) => i + 1)}>重播渐入</button>
      <ol key={run} className={styles.list}>{steps.map((step,i) => <li key={step} style={{ animationDelay:`${i*70}ms` }}>{step}</li>)}</ol>
    </div>
  );
}
