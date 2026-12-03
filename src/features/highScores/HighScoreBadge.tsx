import { cx } from '../../lib/cx';
import { formatPoints } from '../quiz/format';
import type { HighScore } from './highScores';
import styles from './HighScoreBadge.module.css';

interface Props {
  highScore: HighScore | undefined;
  /** Text före poängen. */
  label?: string;
  className?: string;
}

/** På resultatsidan: "🏆 Ditt rekord: 9,5 av 13 poäng". Visar inget om rekord saknas. */
export function HighScoreBadge({ highScore, label = 'Ditt rekord', className }: Props) {
  if (!highScore) return null;
  return (
    <p className={cx(styles.badge, className)}>
      <span aria-hidden="true">🏆 </span>
      {label}: {formatPoints(highScore.score)} av {highScore.total} poäng
    </p>
  );
}
