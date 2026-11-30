import { describe, expect, it } from 'vitest';
import type { WordPair } from '../weeks/types';
import { display } from './answers';
import { OPTION_COUNT, VARIANTS, buildQuestions } from './questions';

const words: WordPair[] = [
  { es: 'la playa', sv: 'stranden' },
  { es: 'Suecia', sv: 'Sverige' },
  { es: 'hermano', sv: 'bror' },
  { es: 'hermana', sv: 'syster' },
  { es: 'una', sv: ['en', 'ett'] },
  { es: 'que', sv: 'som' },
  { es: 'tengo', sv: 'jag har' },
  { es: 'Dinamarca', sv: 'Danmark' },
];

const variantKey = (q: { kind: string; from: string; to: string }) => `${q.kind}:${q.from}-${q.to}`;

describe('buildQuestions', () => {
  const questions = buildQuestions(words);

  it('gör en fråga per glosa', () => {
    expect(questions).toHaveLength(words.length);
    expect(new Set(questions.map((q) => display(q.kind === 'typed' && q.to === 'sv' ? q.prompt : q.prompt))).size).toBe(
      words.length,
    );
  });

  it('använder alla fyra frågetyper jämnt fördelat', () => {
    const counts = new Map<string, number>();
    for (const q of questions) counts.set(variantKey(q), (counts.get(variantKey(q)) ?? 0) + 1);
    expect([...counts.keys()].sort()).toEqual(VARIANTS.map(variantKey).sort());
    expect([...counts.values()]).toEqual(Array(VARIANTS.length).fill(words.length / VARIANTS.length));
  });

  it('frågar och rättar åt rätt håll', () => {
    for (const q of questions) {
      const word = words.find((w) => display(w[q.from]) === q.prompt)!;
      expect(word).toBeDefined();
      if (q.kind === 'typed') {
        expect(q.answer).toEqual(word[q.to]);
      } else {
        expect(q.answer).toBe(display(word[q.to]));
        expect(q.options).toHaveLength(OPTION_COUNT);
        expect(new Set(q.options).size).toBe(OPTION_COUNT);
        expect(q.options).toContain(q.answer);
        const targetDisplays = words.map((w) => display(w[q.to]));
        for (const option of q.options) expect(targetDisplays).toContain(option);
      }
    }
  });

  it('ger nya kombinationer när förhöret görs om', () => {
    const runs = Array.from({ length: 20 }, () =>
      buildQuestions(words)
        .map((q) => `${q.prompt}|${variantKey(q)}`)
        .sort()
        .join(','),
    );
    expect(new Set(runs).size).toBeGreaterThan(1);
  });
});
