import { ButtonLink } from '../components/ui';
import { paths } from '../lib/router';
import { Page } from './Page';
import styles from './pages.module.css';

export function NotFoundPage() {
  return (
    <Page title="Hittades inte">
      <h1 className={styles.pageTitle}>Sidan finns inte</h1>
      <p className={styles.lead}>Förhöret du letar efter finns inte, eller har flyttats.</p>
      <ButtonLink href={paths.home()}>Till veckans förhör</ButtonLink>
    </Page>
  );
}
