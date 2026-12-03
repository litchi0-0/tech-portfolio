import { useEffect, useState } from 'react';
import styles from './Skeleton.module.css';

const names = ['晨间记录','拍摄笔记','周末计划'];

export default function Skeleton() {
  const [run,setRun] = useState(0);
  const [done,setDone] = useState(-1);
  const busy = run !== done;
  useEffect(() => {
    const timer = setTimeout(() => setDone(run),1000);
    return () => clearTimeout(timer);
  },[run]);
  return (
    <div className={`${styles.root} ${styles.stage}`}>
      <h2>最近笔记</h2><button type="button" className={styles.button} onClick={() => setRun((id) => id + 1)}>重新加载</button>
      <p className={styles.status} role="status">{busy ? '正在加载' : '加载完成'}</p>
      <ul className={styles.list} aria-busy={busy}>{names.map((name,i) => <li key={name}>
        <span className={`${styles.thumb} ${busy ? styles.ghost : ''}`} aria-hidden="true">{!busy && i + 1}</span>
        {busy ? <div aria-hidden="true"><span className={styles.ghost} /><span className={styles.ghost} /></div> : <div><strong>{name}</strong><p>最近更新</p></div>}
      </li>)}</ul>
    </div>
  );
}
