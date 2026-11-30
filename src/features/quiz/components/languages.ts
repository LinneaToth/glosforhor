import type { Lang, Question } from '../questions';

export const languageName: Record<Lang, string> = { es: 'spanska', sv: 'svenska' };

export function instructionFor(question: Pick<Question, 'kind' | 'to'>): string {
  const target = languageName[question.to];
  return question.kind === 'choice' ? `Vad blir det på ${target}?` : `Skriv på ${target}`;
}
