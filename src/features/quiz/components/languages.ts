import type { Lang, Question } from '../questions';

export const languageName: Record<Lang, string> = { es: 'spanska', sv: 'svenska' };

export function instructionFor(question: Pick<Question, 'kind' | 'to'>): string {
  const target = languageName[question.to];
  return question.kind === 'choice' ? `Vad blir det på ${target}?` : `Skriv på ${target}`;
}

/** Språk för uppläsning. Sätts uttryckligen så att rätt röst används. */
export const speechLang: Record<Lang, string> = { es: 'es-ES', sv: 'sv-SE' };
