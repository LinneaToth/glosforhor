import type { ComponentPropsWithRef } from 'react';
import { cx } from '../../lib/cx';
import styles from './Card.module.css';

export interface CardProps extends ComponentPropsWithRef<'section'> {
  as?: 'section' | 'article';
}

export function Card({ as: Tag = 'section', className, ...rest }: CardProps) {
  return <Tag className={cx(styles.card, className)} {...rest} />;
}
