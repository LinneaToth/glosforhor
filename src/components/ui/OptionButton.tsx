import type { ComponentPropsWithRef } from 'react';
import { cx } from '../../lib/cx';
import styles from './OptionButton.module.css';

export type OptionState = 'idle' | 'correct' | 'wrong' | 'dimmed';

export interface OptionButtonProps extends ComponentPropsWithRef<'button'> {
  state?: OptionState;
}

const stateLabel: Partial<Record<OptionState, string>> = {
  correct: 'rätt svar',
  wrong: 'ditt svar, fel',
};

export function OptionButton({ state = 'idle', className, children, ...rest }: OptionButtonProps) {
  const label = stateLabel[state];
  return (
    <button type="button" className={cx(styles.option, styles[state], className)} {...rest}>
      <span>{children}</span>
      {label && <span className="visually-hidden">, {label}</span>}
      {state === 'correct' && <span aria-hidden="true">✓</span>}
      {state === 'wrong' && <span aria-hidden="true">✗</span>}
    </button>
  );
}
