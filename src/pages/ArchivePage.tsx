import { weekId, weeks } from '../features/weeks/weeks';
import { Page } from './Page';
import { WeekCard } from './WeekCard';
import styles from './pages.module.css';

export function ArchivePage() {
  return (
    <Page title="Arkiv">
      <h1 className={styles.pageTitle}>Arkiv</h1>
      <p className={styles.lead}>Alla veckors glosor, senaste först.</p>
      <ul className={styles.list}>
        {weeks.map((week) => (
          <li key={weekId(week)}>
            <WeekCard week={week} cta="Öva" />
          </li>
        ))}
      </ul>
    </Page>
  );
}
