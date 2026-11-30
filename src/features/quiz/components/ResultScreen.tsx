import { useEffect, useRef } from 'react';
import { Button, Card } from '../../../components/ui';
import { display } from '../answers';
import { formatPoints } from '../format';
import type { AnswerRecord } from '../useQuiz';
import styles from './Quiz.module.css';

interface Props {
  title: string;
  answers: AnswerRecord[];
  score: number;
  onRestart: () => void;
}

function message(ratio: number): string {
  if (ratio === 1) return 'Fullpott! Snyggt jobbat! 🎉';
  if (ratio >= 0.8) return 'Jättebra! Nästan alla rätt.';
  if (ratio >= 0.5) return 'Bra kämpat! Öva lite till på orden nedan.';
  return 'Bra att du övar! Kör en gång till.';
}

export function ResultScreen({ title, answers, score, onRestart }: Props) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const total = answers.length;
  const toPractise = answers.filter((a) => a.grade.verdict !== 'correct');

  useEffect(() => headingRef.current?.focus(), []);

  return (
    <>
      <h1 ref={headingRef} tabIndex={-1} className={styles.title}>
        {title}: resultat
      </h1>
      <Card>
        <p className={styles.score}>
          {formatPoints(score)} <span className={styles.scoreTotal}>av {total} poäng</span>
        </p>
        <p>{message(total ? score / total : 0)}</p>
      </Card>

      {toPractise.length > 0 && (
        <Card>
          <h2>Öva mer på</h2>
          <ul className={styles.review}>
            {toPractise.map(({ question, given, grade }) => (
              <li key={question.id}>
                <span lang={question.promptLang}>{question.prompt}</span>
                {' = '}
                <strong lang={question.promptLang === 'es' ? 'sv' : 'es'}>{display(question.answer)}</strong>
                <span className={styles.given}>
                  {' '}
                  (du svarade ”{given}”{grade.verdict === 'almost' ? ', halv poäng' : ''})
                </span>
              </li>
            ))}
          </ul>
        </Card>
      )}

      <Button onClick={onRestart} fullWidth>
        Gör förhöret igen
      </Button>
    </>
  );
}
