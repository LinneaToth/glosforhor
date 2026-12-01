import { ButtonLink, Card } from '../components/ui';
import { paths } from '../lib/router';
import { formatTestDate } from '../features/weeks/testDate';
import type { Week } from '../features/weeks/types';
import { weekId } from '../features/weeks/weeks';
import { weekTitle } from '../features/weeks/weekTitle';
import styles from './pages.module.css';

interface Props {
  week: Week;
  headingLevel?: 'h2' | 'h3';
  cta?: string;
}

export function WeekCard({ week, headingLevel: Heading = 'h2', cta = 'Starta förhöret' }: Props) {
  const title = weekTitle(week);
  const id = weekId(week);
  return (
    <Card as="article" className={styles.weekCard}>
      <div>
        <Heading className={styles.weekTitle}>{title}</Heading>
        {week.testDate && (
          <p className={styles.testDate}>
            Glosorna är till <time dateTime={week.testDate}>{formatTestDate(week.testDate)}</time>
          </p>
        )}
        <p className={styles.meta}>{week.words.length} glosor</p>
      </div>
      <ButtonLink href={paths.quiz(id)} fullWidth aria-label={`${cta}: ${title}`}>
        {cta}
      </ButtonLink>
    </Card>
  );
}
