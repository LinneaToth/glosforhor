import { AppShell } from './components/layout/AppShell';
import { QuizScreen } from './features/quiz/components/QuizScreen';
import { latestWeek } from './features/weeks/weeks';

export default function App() {
  const week = latestWeek();

  return (
    <AppShell>
      {week ? (
        <QuizScreen key={`${week.year}-${week.week}`} title={`Vecka ${week.week}`} words={week.words} />
      ) : (
        <p>Inga förhör ännu.</p>
      )}
    </AppShell>
  );
}
