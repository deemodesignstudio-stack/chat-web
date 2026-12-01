import type { IconPaths } from './iconPaths';
import { Icon } from './Icon';
import styles from './TileCard.module.css';

type TileCardProps = {
  /** 줄바꿈 위치를 디자인대로 유지하려고 줄 단위로 받는다. */
  lines: [string, string?];
  icon: IconPaths;
  onClick?: () => void;
  disabled?: boolean;
  /** 로딩 플레이스홀더 (Search-05) */
  loading?: boolean;
};

/** Figma Card/Prompt(1075:78) — 메인 추천 질문, 검색 그래프 카드, 로딩 카드에 공통 사용 */
export function TileCard({ lines, icon, onClick, disabled, loading }: TileCardProps) {
  const className = [styles.card, loading ? styles.loading : ''].join(' ');
  const body = (
    <>
      <span className={styles.text}>
        {lines.filter(Boolean).map((line) => (
          <span key={line} className={styles.line}>
            {line}
          </span>
        ))}
      </span>
      <Icon icon={icon} className={loading ? styles.spin : undefined} />
    </>
  );

  if (loading) {
    return (
      <div className={className} aria-hidden>
        {body}
      </div>
    );
  }

  return (
    <button type="button" className={className} onClick={onClick} disabled={disabled}>
      {body}
    </button>
  );
}
