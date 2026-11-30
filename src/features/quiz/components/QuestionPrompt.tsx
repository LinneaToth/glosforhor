import type { Question } from '../questions';
import { instructionFor } from './languages';
import styles from './Quiz.module.css';

export function QuestionPrompt({ question }: { question: Question }) {
  return (
    <div className={styles.prompt}>
      <p className={styles.instruction}>{instructionFor(question)}</p>
      <h2 className={styles.word} lang={question.from} tabIndex={-1} data-autofocus>
        {question.prompt}
      </h2>
    </div>
  );
}
