import { Feedback, type FeedbackTone } from '../../../components/ui';
import { display } from '../answers';
import type { Verdict } from '../grading';
import type { AnswerRecord } from '../useQuiz';
import styles from './Quiz.module.css';

const tone: Record<Verdict, FeedbackTone> = { correct: 'success', almost: 'warning', wrong: 'danger' };
const title: Record<Verdict, string> = {
  correct: 'Rätt!',
  almost: 'Nästan! Halv poäng',
  wrong: 'Inte riktigt',
};

export function AnswerFeedback({ record }: { record: AnswerRecord }) {
  const { verdict } = record.grade;
  const answerLang = record.question.promptLang === 'es' ? 'sv' : 'es';

  return (
    <Feedback tone={tone[verdict]} title={title[verdict]}>
      {verdict === 'almost' && <p>Kolla accenter och tecken. Så här stavas det:</p>}
      {verdict === 'wrong' && <p>Rätt svar:</p>}
      {verdict !== 'correct' && (
        <p className={styles.correctAnswer} lang={answerLang}>
          {display(record.question.answer)}
        </p>
      )}
      {record.question.note && <p className={styles.note}>💡 {record.question.note}</p>}
    </Feedback>
  );
}
