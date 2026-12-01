import { useEffect, useRef, useState } from 'react';
import { Button, Card, Feedback } from '../../../components/ui';
import { HighScoreBadge } from '../../highScores/HighScoreBadge';
import { beatsRecord, getHighScore, recordScore } from '../../highScores/highScores';
import { display } from '../answers';
import { formatPoints } from '../format';
import type { AnswerRecord } from '../useQuiz';
import styles from './Quiz.module.css';

interface Props {
  weekId: string;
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

export function ResultScreen({ weekId, title, answers, score, onRestart }: Props) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const total = answers.length;
  const toPractise = answers.filter((a) => a.grade.verdict !== 'correct');

  // Rekordet som gällde innan försöket, läst en gång när resultatet visas.
  const [previous] = useState(() => getHighScore(weekId));
  const isNewRecord = beatsRecord(score, total, previous);

  useEffect(() => headingRef.current?.focus(), []);
  useEffect(() => {
    recordScore(weekId, score, total);
  }, [weekId, score, total]);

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
        {isNewRecord ? (
          <Feedback tone="success" title="Nytt rekord! 🏆">
            {previous && (
              <p>
                Förra rekordet var {formatPoints(previous.score)} av {previous.total} poäng.
              </p>
            )}
          </Feedback>
        ) : (
          <HighScoreBadge highScore={previous} />
        )}
      </Card>

      {toPractise.length > 0 && (
        <Card>
          <h2>Öva mer på</h2>
          <ul className={styles.review}>
            {toPractise.map(({ question, given, grade }) => (
              <li key={question.id}>
                <span lang={question.from}>{question.prompt}</span>
                {' = '}
                <strong lang={question.to}>{display(question.answer)}</strong>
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
