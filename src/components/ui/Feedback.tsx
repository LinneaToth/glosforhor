import type { ReactNode } from 'react';
import { cx } from '../../lib/cx';
import styles from './Feedback.module.css';

export type FeedbackTone = 'success' | 'warning' | 'danger';

export interface FeedbackProps {
  tone: FeedbackTone;
  title: string;
  children?: ReactNode;
  className?: string;
}

const icon: Record<FeedbackTone, string> = { success: '✓', warning: '½', danger: '✗' };

export function Feedback({ tone, title, children, className }: FeedbackProps) {
  return (
    <div className={cx(styles.feedback, styles[tone], className)}>
      <span className={styles.icon} aria-hidden="true">
        {icon[tone]}
      </span>
      <div className={styles.body}>
        <p className={styles.title}>{title}</p>
        {children}
      </div>
    </div>
  );
}
