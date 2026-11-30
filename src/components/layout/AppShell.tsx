import type { ReactNode } from 'react';
import styles from './AppShell.module.css';

export interface AppShellProps {
  children: ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  return (
    <div className={styles.shell}>
      <a href="#main" className={styles.skipLink}>
        Hoppa till innehållet
      </a>
      <header className={styles.header}>
        <span className={styles.logo} aria-hidden="true">
          🌲
        </span>
        <span className={styles.title}>Glosförhör</span>
      </header>
      <main id="main" className={styles.main} tabIndex={-1}>
        {children}
      </main>
    </div>
  );
}
