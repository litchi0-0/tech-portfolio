import { useState } from 'react';
import BottomTabBar from './code/react';
import styles from './Demo.module.css';

const PAGE_TITLES: Record<string, string> = {
  home: '首页',
  discover: '发现',
  message: '消息',
  me: '我的',
};

export default function Demo() {
  const [tab, setTab] = useState('home');

  return (
    <div className={styles.screen}>
      <div className={styles.page}>
        <p className={styles.title}>{PAGE_TITLES[tab] ?? '首页'}</p>
        <p className={styles.hint}>点击底部 Tab 切换选中态</p>
      </div>
      <div id="demo-tab-bar" className={styles.controls} tabIndex={-1}>
        <BottomTabBar defaultValue="home" onChange={setTab} />
      </div>
    </div>
  );
}
