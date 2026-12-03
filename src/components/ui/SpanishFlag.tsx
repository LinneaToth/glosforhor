import { cx } from '../../lib/cx';
import styles from './SpanishFlag.module.css';

export interface SpanishFlagProps {
  className?: string;
}

/**
 * Spanska flaggan som SVG (utan statsvapen). Ett emoji-tecken skulle visas
 * som bokstäverna "ES" i Windows, så flaggan ritas själv. Dekorativ.
 */
export function SpanishFlag({ className }: SpanishFlagProps) {
  return (
    <svg viewBox="0 0 3 2" className={cx(styles.flag, className)} aria-hidden="true" focusable="false">
      <rect width="3" height="2" className={styles.red} />
      <rect y="0.5" width="3" height="1" className={styles.yellow} />
    </svg>
  );
}
