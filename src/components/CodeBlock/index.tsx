import { useEffect, useState } from 'react';
import { Tabs } from 'antd';
import type { CodeFile } from '../../patterns/types';
import { CopyButton } from '../CopyButton';
import { highlight } from './highlight';
import styles from './CodeBlock.module.css';

interface CodeBlockProps {
  files: CodeFile[];
  countKey: string;
}

/** 多文件 Tabs + shiki 高亮（懒加载）+ 按文件复制。 */
export function CodeBlock({ files, countKey }: CodeBlockProps) {
  const [active, setActive] = useState(files[0]?.path ?? '');
  const [results, setResults] = useState(() => new Map<CodeFile, string | null>());

  const file = files.find((f) => f.path === active) ?? files[0];

  useEffect(() => {
    if (!file) return;
    let cancelled = false;
    highlight(file.content, file.lang).then((result) => {
      if (cancelled) return;
      setResults((previous) => new Map(previous).set(file, result));
    });
    return () => {
      cancelled = true;
    };
  }, [file]);

  if (!file) return null;
  const html = results.get(file);

  return (
    <div className={styles.wrap}>
      <div className={styles.header}>
        <Tabs
          className={styles.tabs}
          size="small"
          activeKey={file.path}
          onChange={setActive}
          items={files.map((f) => ({ key: f.path, label: f.path }))}
        />
      </div>
      <div className={styles.body}>
        <div className={styles.actions}>
          <CopyButton key={file.path} text={file.content} countKey={countKey} kind="code" />
        </div>
        {html === undefined ? (
          <div className={styles.loading}>高亮加载中…</div>
        ) : html ? (
          <div
            className={styles.code}
            // shiki 输出为受信任的静态 HTML（仅 span/类名/内联色值）
            dangerouslySetInnerHTML={{ __html: html }}
          />
        ) : (
          <pre className={styles.fallback}>{file.content}</pre>
        )}
      </div>
    </div>
  );
}
