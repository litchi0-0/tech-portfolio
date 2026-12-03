import { Link } from 'react-router-dom';
import { countKey } from '../../patterns/types';
import type { PatternMeta } from '../../patterns/types';
import { readCount, totalCopies, useCounts } from '../../hooks/useCounts';
import { TagList } from '../TagList';
import styles from './PatternCard.module.css';

interface PatternCardProps {
  pattern: PatternMeta;
  onTagClick?: (tag: string) => void;
}

export function PatternCard({ pattern, onTagClick }: PatternCardProps) {
  const impl = pattern.implementations[0];
  const key = impl ? countKey(pattern, impl.framework) : '';
  const map = useCounts(key ? [key] : []);
  const copies = key ? totalCopies(readCount(map, key)) : 0;

  return (
    <article className={styles.card}>
      <div className={styles.head}>
        <h3 className={styles.title}>
          <Link to={`/${pattern.platform}/${pattern.category}/${pattern.slug}`}>
            {pattern.title}
          </Link>
        </h3>
        <span className={styles.copies}>{copies} 次复制</span>
      </div>
      <p className={styles.summary}>{pattern.summary}</p>
      <TagList tags={pattern.tags} onTagClick={onTagClick} />
    </article>
  );
}
