import type { Question } from '../questions';
import { instructionFor } from './languages';
import { SayWord } from './SayWord';
import styles from './Quiz.module.css';

export function QuestionPrompt({ question }: { question: Question }) {
  return (
    <div className={styles.prompt}>
      <p className={styles.instruction}>{instructionFor(question)}</p>
      <div className={styles.wordRow}>
        <h2 className={styles.word} lang={question.from} tabIndex={-1} data-autofocus>
          {question.prompt}
        </h2>
        {/* Bara frågeordet läses upp, aldrig svaret, så att stavningen inte avslöjas. */}
        <SayWord text={question.prompt} lang={question.from} />
      </div>
    </div>
  );
}
