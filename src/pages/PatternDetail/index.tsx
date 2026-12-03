import { Suspense, lazy, useEffect, useState } from 'react';
import type { ComponentType } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Empty, Segmented, Tabs } from 'antd';
import { findCategory, findPlatform, getPattern } from '../../patterns';
import { countKey, type PatternMeta } from '../../patterns/types';
import { readCount, reportView, useCounts } from '../../hooks/useCounts';
import { DemoFrame } from '../../components/DemoFrame';
import { CodeBlock } from '../../components/CodeBlock';
import { CopyButton } from '../../components/CopyButton';
import { TagList } from '../../components/TagList';
import { useSiteFilter } from '../../layouts/site-context';
import styles from './PatternDetail.module.css';

// 懒加载各条目的 Demo，不进首屏包
const demoLoaders = import.meta.glob<{ default: ComponentType }>(
  '../../patterns/*/*/*/Demo.tsx',
);
const demos = Object.fromEntries(Object.entries(demoLoaders).map(([path, load]) => [path, lazy(load)]));

export default function PatternDetail() {
  const { platform, category, slug } = useParams();
  const pattern = getPattern(platform, category, slug);
  return pattern ? <Detail key={pattern.slug} pattern={pattern} /> : <Empty description="条目不存在" className={styles.empty} />;
}

function Detail({ pattern }: { pattern: PatternMeta }) {
  const [fwIndex, setFwIndex] = useState(0);
  const { setFilter } = useSiteFilter();
  const navigate = useNavigate();
  const current = pattern.implementations[fwIndex];
  const key = current ? countKey(pattern, current.framework) : '';
  const counts = useCounts(key ? [key] : []);
  const stat = key ? readCount(counts, key) : null;
  const Demo = demos[`../../patterns/${pattern.platform}/${pattern.category}/${pattern.slug}/Demo.tsx`];

  useEffect(() => {
    document.title = `${pattern.title} - 实现库`;
    if (key) reportView(key);
  }, [pattern.title, key]);

  return (
    <article className={styles.page}>
      <header className={styles.header}>
        <div className={styles.heading}>
          <p className={styles.breadcrumb}>
            {findPlatform(pattern.platform)?.label} / {findCategory(pattern.platform, pattern.category)?.label}
          </p>
          <h1 className={styles.title}>{pattern.title}</h1>
          <p className={styles.summary}>{pattern.summary}</p>
          {stat && (
            <p className={styles.stats}>
              代码复制 {stat.codeCopies} · 提示词复制 {stat.promptCopies} · 浏览 {stat.views}
            </p>
          )}
        </div>
        <nav className={styles.shortcuts} aria-label="条目区块">
          <a href={pattern.slug === 'bottom-tab-bar' ? '#demo-tab-bar' : '#demo'}>演示</a>
          {current && <a href="#code">代码</a>}
          <a href="#about">说明</a>
        </nav>
      </header>

      <section id="demo" className={styles.demo} tabIndex={-1}>
        <h2 className={styles.sectionTitle}>演示</h2>
        <DemoFrame type={pattern.platform === 'mobile' ? 'phone' : 'desktop'}>
          <Suspense fallback={<div className={styles.demoLoading}>演示加载中…</div>}>
            {Demo ? <Demo /> : <Empty description="暂无演示" />}
          </Suspense>
        </DemoFrame>
      </section>

      {current && (
        <section id="code" className={styles.codeSection} tabIndex={-1}>
          <div className={styles.codeHeader}>
            <h2 className={styles.sectionTitle}>代码与提示词</h2>
            {pattern.implementations.length > 1 && (
              <Segmented
                value={fwIndex}
                onChange={(v) => setFwIndex(v as number)}
                options={pattern.implementations.map((it, i) => ({ label: it.label, value: i }))}
              />
            )}
          </div>
          <Tabs
            items={[
              {
                key: 'code',
                label: '代码',
                children: (
                  <CodeBlock key={key} files={current.files} countKey={key} />
                ),
              },
              {
                key: 'prompt',
                label: '提示词',
                children: (
                  <div className={styles.promptWrap}>
                    <div className={styles.promptActions}>
                      <CopyButton text={current.prompt} countKey={key} kind="prompt" />
                    </div>
                    <pre className={styles.promptRaw}>{current.prompt}</pre>
                  </div>
                ),
              },
            ]}
          />
        </section>
      )}

      <section id="about" className={styles.about} tabIndex={-1}>
        <h2 className={styles.sectionTitle}>说明</h2>
        <p className={styles.aboutText}>{pattern.summary}</p>
        {pattern.source && (
          <p className={styles.source}>
            来源：
            {/^https?:\/\//.test(pattern.source) ? (
              <a href={pattern.source} target="_blank" rel="noreferrer">
                {pattern.source}
              </a>
            ) : (
              pattern.source
            )}
          </p>
        )}
        <div className={styles.aboutTags}>
          <span className={styles.tagLabel}>标签</span>
          <TagList tags={pattern.tags} onTagClick={(tag) => {
            setFilter(tag);
            navigate('/');
          }} />
        </div>
      </section>
    </article>
  );
}
