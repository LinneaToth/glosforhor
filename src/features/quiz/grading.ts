import type { Answer } from '../weeks/types';
import { toList } from './answers';

export type Verdict = 'correct' | 'almost' | 'wrong';

export interface Grade {
  verdict: Verdict;
  points: number;
}

export const POINTS: Record<Verdict, number> = { correct: 1, almost: 0.5, wrong: 0 };

/** Versaler och extra mellanslag räknas inte som fel. */
function normalize(text: string): string {
  return text.normalize('NFC').trim().replace(/\s+/g, ' ').toLocaleLowerCase('es');
}

/** Tar bort accenter (á → a, ñ → n) och skiljetecken som ¿ ¡ ' , . */
function stripMarks(text: string): string {
  return text
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/[\p{P}\p{S}]/gu, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Rättar ett skrivet svar.
 * - Exakt rätt (bortsett från versaler/mellanslag): 1 poäng
 * - Rätt bortsett från accenter och skiljetecken: ½ poäng
 * - Annars: 0 poäng
 */
export function grade(input: string, expected: Answer): Grade {
  const given = normalize(input);
  const accepted = toList(expected).map(normalize);

  let verdict: Verdict = 'wrong';
  if (given && accepted.includes(given)) {
    verdict = 'correct';
  } else if (given && accepted.some((a) => stripMarks(a) === stripMarks(given))) {
    verdict = 'almost';
  }
  return { verdict, points: POINTS[verdict] };
}
