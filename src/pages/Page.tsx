import { useEffect, type ReactNode } from 'react';

const APP_NAME = 'Glosförhör';
let hasNavigated = false;

interface Props {
  title: string;
  children: ReactNode;
}

/** Sätter sidtiteln och flyttar fokus till innehållet när eleven byter sida. */
export function Page({ title, children }: Props) {
  useEffect(() => {
    document.title = `${title} – ${APP_NAME}`;
    if (hasNavigated) {
      document.getElementById('main')?.focus();
      window.scrollTo(0, 0);
    }
    hasNavigated = true;
  }, [title]);

  return <>{children}</>;
}
