import { useState } from 'react';
import styles from './CardHover.module.css';

const cards = [['01','设计笔记','归档值得记录的界面细节。'],['02','交互手册','整理常用触发方式和反馈。'],['03','排版观察','比较内容结构和阅读节奏。']];

export default function CardHover() {
  const [selected,setSelected] = useState('');
  return (
    <div className={`${styles.root} ${styles.stage}`}>
      <h2>精选文档</h2>
      <div className={styles.cards}>{cards.map(([index,title,text]) => <button key={index} className={styles.card} type="button" onClick={() => setSelected(title)}><span>{index}</span><strong>{title}</strong><span>{text}</span></button>)}</div>
      <p role="status">{selected ? `已选择：${selected}` : '悬停或键盘聚焦任一卡片。'}</p>
    </div>
  );
}
