import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import type { WordPair } from '../../weeks/types';
import { display } from '../answers';
import { formatPoints } from '../format';
import { QuizScreen } from './QuizScreen';

const words: WordPair[] = [
  { es: 'ah, sí', sv: 'jaha' },
  { es: 'que', sv: 'som' },
  { es: 'hermano', sv: 'bror' },
  { es: 'Suecia', sv: 'Sverige' },
];

/** Svar utan accenter och skiljetecken, som ger halv poäng om originalet hade sådana. */
const sloppy = (text: string) => text.normalize('NFD').replace(/\p{M}|,/gu, '');

describe('QuizScreen', () => {
  it('går igenom alla frågor med tangentbord och mus och visar resultatet', async () => {
    const user = userEvent.setup();
    render(<QuizScreen title="Vecka 49" words={words} />);

    let expectedScore = 0;
    for (let i = 0; i < words.length; i++) {
      const prompt = screen.getByRole('heading', { level: 2 }).textContent!;
      const textbox = screen.queryByRole('textbox');
      const lang = textbox ? (textbox.getAttribute('lang') as 'es' | 'sv') : undefined;
      const word = words.find((w) => display(w.es) === prompt || display(w.sv) === prompt)!;

      if (textbox && lang) {
        const expected = display(word[lang]);
        const typed = sloppy(expected);
        await user.type(textbox, `${typed}{Enter}`);
        const almost = typed !== expected;
        expectedScore += almost ? 0.5 : 1;
        expect(screen.getByText(almost ? 'Nästan! Halv poäng' : 'Rätt!')).toBeInTheDocument();
      } else {
        const target = display(word.es) === prompt ? word.sv : word.es;
        await user.click(screen.getByRole('button', { name: display(target) }));
        expectedScore += 1;
        expect(screen.getByText('Rätt!')).toBeInTheDocument();
      }

      const next = screen.getByRole('button', { name: i === words.length - 1 ? 'Visa resultat' : 'Fortsätt' });
      expect(next).toHaveFocus();
      await user.keyboard('{Enter}');
    }

    expect(screen.getByRole('heading', { name: 'Vecka 49: resultat' })).toHaveFocus();
    expect(screen.getByText(formatPoints(expectedScore))).toBeInTheDocument();
  });
});
