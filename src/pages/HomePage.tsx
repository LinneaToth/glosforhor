import { ButtonLink } from '../components/ui';
import { paths } from '../lib/router';
import { weeks } from '../features/weeks/weeks';
import { Page } from './Page';
import { WeekCard } from './WeekCard';
import styles from './pages.module.css';

export function HomePage() {
  const [latest, ...older] = weeks;

  return (
    <Page title="Veckans förhör">
      <h1 className={styles.pageTitle}>Veckans förhör</h1>
      {latest ? <WeekCard week={latest} /> : <p>Inga förhör ännu.</p>}
      {older.length > 0 && (
        <ButtonLink href={paths.archive()} variant="secondary" fullWidth>
          Öva på tidigare veckor ({older.length})
        </ButtonLink>
      )}
    </Page>
  );
}
