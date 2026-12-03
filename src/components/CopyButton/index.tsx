import { useState } from 'react';
import { App } from 'antd';
import { CheckOutlined, CopyOutlined } from '@ant-design/icons';
import { copyText } from '../../utils/clipboard';
import { reportCopy } from '../../hooks/useCounts';
import type { CountKind } from '../../hooks/useCounts';
import styles from './CopyButton.module.css';

interface CopyButtonProps {
  text: string;
  /** 计数 key，如 mobile.nav.bottom-tab-bar.react */
  countKey: string;
  kind: CountKind;
}

/** 复制 → POST 上报 → ✓ 1.5s；剪贴板失败提示，上报失败静默。 */
export function CopyButton({ text, countKey, kind }: CopyButtonProps) {
  const { message } = App.useApp();
  const [copied, setCopied] = useState(false);

  const onClick = async () => {
    const ok = await copyText(text);
    if (!ok) {
      message.error('复制失败，请手动复制');
      return;
    }
    reportCopy(countKey, kind);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  };

  return (
    <button
      type="button"
      className={copied ? styles.done : styles.btn}
      onClick={onClick}
      aria-label={copied ? '已复制' : '复制'}
    >
      {copied ? <CheckOutlined /> : <CopyOutlined />}
      <span>{copied ? '已复制' : '复制'}</span>
    </button>
  );
}
