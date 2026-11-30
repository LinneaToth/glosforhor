import type { Question } from '../questions';
import styles from './Quiz.module.css';

const instruction: Record<Question['promptLang'], string> = {
  es: 'Vad betyder det på svenska?',
  sv: 'Skriv på spanska',
};

export function QuestionPrompt({ question }: { question: Question }) {
  return (
    <div className={styles.prompt}>
      <p className={styles.instruction}>{instruction[question.promptLang]}</p>
      <h2 className={styles.word} lang={question.promptLang} tabIndex={-1} data-autofocus>
        {question.prompt}
      </h2>
    </div>
  );
}
