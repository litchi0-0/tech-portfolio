import { useState } from 'react';
import styles from './NavBar.module.css';

export default function NavBar() {
  const [detail, setDetail] = useState(true);
  const [solid, setSolid] = useState(false);
  const [saved, setSaved] = useState(false);
  return (
    <div className={`${styles.root} ${styles.screen}`}>
      <header className={`${styles.header} ${solid ? styles.solid : ''}`}>
        {detail && <button type="button" onClick={() => { setDetail(false); setSolid(false); }}>‹ 返回</button>}
        <strong>{detail ? '阅读详情' : '目录'}</strong>
        {detail && <button type="button" aria-pressed={saved} onClick={() => setSaved(!saved)}>{saved ? '已收藏' : '收藏'}</button>}
      </header>
      {detail ? (
        <div className={styles.scroll} onScroll={(e) => setSolid(e.currentTarget.scrollTop >= 24)}>
          <div className={styles.hero}><h2>一份阅读笔记</h2><p>向下滚动，观察顶栏的背景变化。</p></div>
          {['缘起', '记录', '小结'].map((item) => <section key={item} className={styles.section}><h3>{item}</h3><p>把当下的观察写下来，之后翻阅时更容易找到线索。</p></section>)}
        </div>
      ) : <div className={styles.menu}><button className={styles.button} type="button" onClick={() => setDetail(true)}>打开阅读详情</button></div>}
    </div>
  );
}
