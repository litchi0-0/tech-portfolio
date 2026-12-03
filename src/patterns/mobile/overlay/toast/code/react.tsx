import { useEffect, useState } from 'react';
import styles from './Toast.module.css';

type Message = { id:number; text:string };

export default function Toast() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [sequence, setSequence] = useState(0);
  const current = messages[0];
  useEffect(() => {
    if (!current) return;
    const timer = setTimeout(() => setMessages((items) => items.slice(1)),1600);
    return () => clearTimeout(timer);
  }, [current]);
  const enqueue = (text:string) => {
    setMessages((items) => [...items, { id:sequence, text }]);
    setSequence((id) => id + 1);
  };
  return (
    <div className={`${styles.root} ${styles.stage}`}>
      <h2>队列式反馈</h2><p>快速连续点击，观察提示顺序。</p>
      <div className={styles.actions}>
        <button type="button" className={styles.button} onClick={() => enqueue('已保存')}>保存</button>
        <button type="button" className={styles.button} onClick={() => enqueue('已归档')}>归档</button>
      </div>
      <p>等待中的提示：{Math.max(0,messages.length - 1)}</p>
      <div className={styles.area} role="status">{current && <span key={current.id} className={styles.toast}>{current.text}</span>}</div>
    </div>
  );
}
