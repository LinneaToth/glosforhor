import { describe, expect, it } from 'vitest';
import type { WordPair } from '../weeks/types';
import { OPTION_COUNT, buildQuestions } from './questions';

const words: WordPair[] = [
  { es: 'la playa', sv: 'stranden' },
  { es: 'Suecia', sv: 'Sverige' },
  { es: 'hermano', sv: 'bror' },
  { es: 'hermana', sv: 'syster' },
  { es: 'una', sv: ['en', 'ett'] },
];

describe('buildQuestions', () => {
  const questions = buildQuestions(words);

  it('gör en fråga per glosa och varvar frågetyper', () => {
    expect(questions).toHaveLength(words.length);
    expect(questions.map((q) => q.kind)).toEqual(['choice', 'typed', 'choice', 'typed', 'choice']);
  });

  it('flervalsfrågor har rätt svar bland unika alternativ', () => {
    for (const q of questions) {
      if (q.kind !== 'choice') continue;
      expect(q.options).toHaveLength(OPTION_COUNT);
      expect(new Set(q.options).size).toBe(OPTION_COUNT);
      expect(q.options).toContain(q.answer);
    }
  });

  it('skrivfrågor frågar på svenska och väntar sig spanska', () => {
    for (const q of questions) {
      if (q.kind !== 'typed') continue;
      expect(q.promptLang).toBe('sv');
      const word = words.find((w) => w.sv === q.prompt || (Array.isArray(w.sv) && w.sv.join(', ') === q.prompt));
      expect(q.answer).toBe(word?.es);
    }
  });
});
