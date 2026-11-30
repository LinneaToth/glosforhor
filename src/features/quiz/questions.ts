import type { Answer, WordPair } from '../weeks/types';
import { display } from './answers';

export type Random = () => number;

interface BaseQuestion {
  id: string;
  /** Det eleven ska översätta */
  prompt: string;
  promptLang: 'es' | 'sv';
  answer: Answer;
  note?: string;
}

export interface ChoiceQuestion extends BaseQuestion {
  kind: 'choice';
  options: string[];
}

export interface TypedQuestion extends BaseQuestion {
  kind: 'typed';
}

export type Question = ChoiceQuestion | TypedQuestion;

export const OPTION_COUNT = 4;

export function shuffle<T>(items: readonly T[], random: Random = Math.random): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/**
 * Bygger ett förhör: en fråga per glosa i slumpad ordning.
 * Varannan fråga är flerval (spanska → svenska), varannan skrivs (svenska → spanska),
 * så att eleven får öva på att stava på spanska.
 */
export function buildQuestions(words: readonly WordPair[], random: Random = Math.random): Question[] {
  const allSwedish = [...new Set(words.map((w) => display(w.sv)))];

  return shuffle(words, random).map((word, index): Question => {
    const id = `${index}-${display(word.es)}`;

    if (index % 2 === 0) {
      const correct = display(word.sv);
      const distractors = shuffle(
        allSwedish.filter((sv) => sv !== correct),
        random,
      ).slice(0, OPTION_COUNT - 1);
      return {
        kind: 'choice',
        id,
        prompt: display(word.es),
        promptLang: 'es',
        answer: correct,
        options: shuffle([correct, ...distractors], random),
        note: word.note,
      };
    }

    return {
      kind: 'typed',
      id,
      prompt: display(word.sv),
      promptLang: 'sv',
      answer: word.es,
      note: word.note,
    };
  });
}
