import { QuizScreen } from '../features/quiz/components/QuizScreen';
import { findWeek } from '../features/weeks/weeks';
import { weekTitle } from '../features/weeks/weekTitle';
import { NotFoundPage } from './NotFoundPage';
import { Page } from './Page';

export function QuizPage({ weekId }: { weekId: string }) {
  const week = findWeek(weekId);
  if (!week) return <NotFoundPage />;

  const title = weekTitle(week);
  return (
    <Page title={title}>
      <QuizScreen key={weekId} weekId={weekId} title={title} words={week.words} answerIn={week.answerIn} />
    </Page>
  );
}
