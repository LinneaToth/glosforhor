import type { MouseEvent, ReactNode } from 'react';
import { paths, type Route } from '../../lib/router';
import styles from './AppShell.module.css';

export interface AppShellProps {
  route: Route;
  children: ReactNode;
}

const navItems = [
  { label: 'Veckans förhör', href: paths.home(), active: (r: Route) => r.name === 'home' },
  { label: 'Arkiv', href: paths.archive(), active: (r: Route) => r.name === 'archive' },
];

export function AppShell({ route, children }: AppShellProps) {
  return (
    <div className={styles.shell}>
      <a href="#main" className={styles.skipLink} onClick={skipToMain}>
        Hoppa till innehållet
      </a>
      <header className={styles.header}>
        <a href={paths.home()} className={styles.brand}>
          <span className={styles.logo} aria-hidden="true">
            🌲
          </span>
          <span className={styles.title}>Glosförhör</span>
        </a>
        <nav aria-label="Huvudmeny">
          <ul className={styles.nav}>
            {navItems.map((item) => (
              <li key={item.href}>
                <a href={item.href} className={styles.navLink} aria-current={item.active(route) ? 'page' : undefined}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>
      <main id="main" className={styles.main} tabIndex={-1}>
        {children}
      </main>
    </div>
  );
}

/** Hash-routern använder #, så hopplänken flyttar fokus själv i stället för att byta adress. */
function skipToMain(event: MouseEvent) {
  event.preventDefault();
  document.getElementById('main')?.focus();
}
