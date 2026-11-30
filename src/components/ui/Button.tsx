import type { ComponentPropsWithRef } from 'react';
import { cx } from '../../lib/cx';
import styles from './Button.module.css';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost';

interface ButtonStyleProps {
  variant?: ButtonVariant;
  fullWidth?: boolean;
}

export interface ButtonProps extends ComponentPropsWithRef<'button'>, ButtonStyleProps {}
export interface ButtonLinkProps extends ComponentPropsWithRef<'a'>, ButtonStyleProps {}

function buttonClass({ variant = 'primary', fullWidth = false }: ButtonStyleProps, className?: string) {
  return cx(styles.button, styles[variant], fullWidth && styles.fullWidth, className);
}

export function Button({ variant, fullWidth, type = 'button', className, ...rest }: ButtonProps) {
  return <button type={type} className={buttonClass({ variant, fullWidth }, className)} {...rest} />;
}

/** En länk som ser ut som en knapp, för navigering. */
export function ButtonLink({ variant, fullWidth, className, ...rest }: ButtonLinkProps) {
  return <a className={buttonClass({ variant, fullWidth }, className)} {...rest} />;
}
