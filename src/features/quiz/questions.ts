import type { Answer, WordPair } from '../weeks/types';
import { display, toList } from './answers';

export type Random = () => number;
export type Lang = 'es' | 'sv';
export type QuestionKind = 'choice' | 'typed';

export interface Variant {
  kind: QuestionKind;
  from: Lang;
  to: Lang;
}

/** Alla sätt ett ord kan förhöras på. */
export const VARIANTS: readonly Variant[] = [
  { kind: 'choice', from: 'es', to: 'sv' },
  { kind: 'choice', from: 'sv', to: 'es' },
  { kind: 'typed', from: 'sv', to: 'es' },
  { kind: 'typed', from: 'es', to: 'sv' },
];

interface BaseQuestion extends Variant {
  id: string;
  /** Det eleven ska översätta */
  prompt: string;
  /** Det som visas som rätt svar */
  answer: Answer;
  /** Alla svar som ger full poäng */
  accepted: string[];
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

export interface QuizOptions {
  /** Bara frågor som besvaras på detta språk. Utelämnat = båda hållen. */
  answerIn?: Lang;
}

/** Frågetyperna som används med givna inställningar. */
export function variantsFor({ answerIn }: QuizOptions = {}): readonly Variant[] {
  return answerIn ? VARIANTS.filter((v) => v.to === answerIn) : VARIANTS;
}

/** Fördelar frågetyperna jämnt över förhöret, i slumpad ordning. */
function pickVariants(count: number, variants: readonly Variant[], random: Random): Variant[] {
  const offset = Math.floor(random() * variants.length);
  const evenly = Array.from({ length: count }, (_, i) => variants[(i + offset) % variants.length]);
  return shuffle(evenly, random);
}

/**
 * Bygger ett förhör: en fråga per glosa i slumpad ordning. Varje glosa får en
 * slumpad frågetyp (flerval eller skriv, åt något av hållen), och typerna
 * fördelas jämnt. Görs förhöret om blir det nya kombinationer.
 * Med `answerIn` frågas bara åt ett håll.
 */
export function buildQuestions(
  words: readonly WordPair[],
  options: QuizOptions = {},
  random: Random = Math.random,
): Question[] {
  const allDisplays: Record<Lang, string[]> = {
    es: [...new Set(words.map((w) => display(w.es)))],
    sv: [...new Set(words.map((w) => display(w.sv)))],
  };
  const variants = pickVariants(words.length, variantsFor(options), random);

  return shuffle(words, random).map((word, index): Question => {
    const variant = variants[index];
    const accepted = [...toList(word[variant.to]), ...(word.accept?.[variant.to] ?? [])];
    const base = {
      id: `${index}-${display(word.es)}`,
      from: variant.from,
      to: variant.to,
      prompt: display(word[variant.from]),
      accepted,
      note: word.note,
    };

    if (variant.kind === 'typed') {
      return { ...base, kind: 'typed', answer: word[variant.to] };
    }

    const correct = display(word[variant.to]);
    // Inget annat alternativ får också vara rätt, t.ex. "un" när rätt svar är "una".
    const isAlsoCorrect = (option: string) => toList(option.split(', ')).some((part) => accepted.includes(part));
    const distractors = shuffle(
      allDisplays[variant.to].filter((option) => option !== correct && !isAlsoCorrect(option)),
      random,
    ).slice(0, OPTION_COUNT - 1);
    return { ...base, kind: 'choice', answer: correct, accepted: [correct], options: shuffle([correct, ...distractors], random) };
  });
}
