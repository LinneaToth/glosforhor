import { useState, type FormEvent } from 'react';
import { Button, TextField } from '../../../components/ui';
import type { TypedQuestion } from '../questions';
import type { AnswerRecord } from '../useQuiz';
import styles from './Quiz.module.css';

interface Props {
  question: TypedQuestion;
  pending: AnswerRecord | null;
  onAnswer: (given: string) => void;
}

export function TypedAnswer({ question, pending, onAnswer }: Props) {
  const [value, setValue] = useState('');

  function submit(event: FormEvent) {
    event.preventDefault();
    if (value.trim()) onAnswer(value);
  }

  return (
    <form className={styles.typed} onSubmit={submit}>
      <TextField
        label={`Översätt ”${question.prompt}” till spanska`}
        hideLabel
        lang="es"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        readOnly={pending !== null}
        placeholder="Skriv ditt svar"
        enterKeyHint="done"
        data-autofocus
      />
      {!pending && (
        <Button type="submit" fullWidth disabled={!value.trim()}>
          Kontrollera
        </Button>
      )}
    </form>
  );
}
