import { useEffect, useRef } from 'react';
import { Button, Card, ProgressBar } from '../../../components/ui';
import type { WordPair } from '../../weeks/types';
import type { QuizOptions } from '../questions';
import { useQuiz } from '../useQuiz';
import { AnswerFeedback } from './AnswerFeedback';
import { ChoiceAnswer } from './ChoiceAnswer';
import { QuestionPrompt } from './QuestionPrompt';
import { ResultScreen } from './ResultScreen';
import { TypedAnswer } from './TypedAnswer';
import styles from './Quiz.module.css';

interface Props extends QuizOptions {
  /** Veckans id, t.ex. 2026-v49. Används som nyckel för rekordet. */
  weekId: string;
  title: string;
  words: readonly WordPair[];
}

export function QuizScreen({ weekId, title, words, answerIn }: Props) {
  const quiz = useQuiz(words, { answerIn });
  const cardRef = useRef<HTMLElement>(null);
  const continueRef = useRef<HTMLButtonElement>(null);
  const isFirst = useRef(true);

  // Efter svar: fokus på "Fortsätt". Ny fråga: fokus på svarsfältet eller frågan (inte vid sidladdning).
  useEffect(() => {
    if (quiz.pending) {
      continueRef.current?.focus();
    } else if (!isFirst.current) {
      const card = cardRef.current;
      (card?.querySelector<HTMLElement>('input[data-autofocus]') ?? card?.querySelector<HTMLElement>('[data-autofocus]'))?.focus();
    }
    isFirst.current = false;
  }, [quiz.pending, quiz.position]);

  if (quiz.done) {
    return <ResultScreen weekId={weekId} title={title} answers={quiz.answers} score={quiz.score} onRestart={quiz.restart} />;
  }

  const { question, pending } = quiz;
  if (!question) return null;

  return (
    <>
      <div className={styles.header}>
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.counter}>
          Fråga {quiz.position} av {quiz.total}
        </p>
        <ProgressBar value={quiz.position - 1} max={quiz.total} label="Förhörets framsteg" />
      </div>

      <Card ref={cardRef} key={question.id} aria-label={`Fråga ${quiz.position}`}>
        <QuestionPrompt question={question} />
        {question.kind === 'choice' ? (
          <ChoiceAnswer question={question} pending={pending} onAnswer={quiz.answer} />
        ) : (
          <TypedAnswer question={question} pending={pending} onAnswer={quiz.answer} />
        )}

        <div aria-live="polite" className={styles.live}>
          {pending && <AnswerFeedback record={pending} />}
        </div>

        {pending && (
          <Button ref={continueRef} onClick={quiz.next} fullWidth>
            {quiz.position === quiz.total ? 'Visa resultat' : 'Fortsätt'}
          </Button>
        )}
      </Card>
    </>
  );
}
