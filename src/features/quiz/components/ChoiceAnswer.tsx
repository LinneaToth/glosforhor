import { OptionButton, type OptionState } from '../../../components/ui';
import type { ChoiceQuestion } from '../questions';
import type { AnswerRecord } from '../useQuiz';
import styles from './Quiz.module.css';

interface Props {
  question: ChoiceQuestion;
  pending: AnswerRecord | null;
  onAnswer: (given: string) => void;
}

function optionState(option: string, question: ChoiceQuestion, pending: AnswerRecord | null): OptionState {
  if (!pending) return 'idle';
  if (option === question.answer) return 'correct';
  if (option === pending.given) return 'wrong';
  return 'dimmed';
}

export function ChoiceAnswer({ question, pending, onAnswer }: Props) {
  return (
    <ul className={styles.options} aria-label="Svarsalternativ">
      {question.options.map((option) => (
        <li key={option}>
          <OptionButton
            state={optionState(option, question, pending)}
            disabled={pending !== null}
            onClick={() => onAnswer(option)}
            lang={question.to}
          >
            {option}
          </OptionButton>
        </li>
      ))}
    </ul>
  );
}
