import styles from './TagList.module.css';

interface TagListProps {
  tags: string[];
  onTagClick?: (tag: string) => void;
}

export function TagList({ tags, onTagClick }: TagListProps) {
  if (tags.length === 0) return null;
  return (
    <div className={styles.list}>
      {tags.map((tag) => (
        onTagClick ? (
          <button key={tag} type="button" className={styles.tag} aria-label={`按标签筛选：${tag}`} onClick={() => onTagClick(tag)}>
            {tag}
          </button>
        ) : (
          <span key={tag} className={styles.tag}>{tag}</span>
        )
      ))}
    </div>
  );
}
