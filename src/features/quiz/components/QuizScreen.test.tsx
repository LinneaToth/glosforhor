import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import type { WordPair } from '../../weeks/types';
import { display } from '../answers';
import { getHighScore, recordScore } from '../../highScores/highScores';
import { formatPoints } from '../format';
import { ResultScreen } from './ResultScreen';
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
    render(<QuizScreen weekId="2026-v49" title="Vecka 49" words={words} />);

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
    expect(screen.getByText('Nytt rekord! 🏆')).toBeInTheDocument();
    expect(getHighScore('2026-v49')).toMatchObject({ score: expectedScore, total: words.length });
  });
});

describe('QuizScreen med svar på spanska', () => {
  it('frågar på svenska och visar det spanska ordet efter rätt svar', async () => {
    const user = userEvent.setup();
    render(<QuizScreen weekId="2026-v50" title="Vecka 50" words={[{ es: 'dieciséis', sv: 'sexton' }]} answerIn="es" />);

    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('sexton');
    const textbox = screen.queryByRole('textbox');
    if (textbox) await user.type(textbox, 'dieciséis{Enter}');
    else await user.click(screen.getByRole('button', { name: 'dieciséis' }));

    expect(screen.getByText('Rätt!')).toBeInTheDocument();
    expect(screen.getByText('Så här låter det:')).toBeInTheDocument();
    expect(screen.getByText('dieciséis', { selector: 'p' })).toHaveAttribute('lang', 'es');
  });
});

describe('ResultScreen och rekord', () => {
  const renderResult = (score: number) =>
    render(<ResultScreen weekId="2026-v49" title="Vecka 49" answers={[]} score={score} onRestart={() => {}} />);

  it('visar det gamla rekordet när försöket inte slår det', () => {
    recordScore('2026-v49', 0, 4);
    // answers=[] ger total 0, som aldrig blir rekord
    renderResult(0);
    expect(screen.queryByText(/Nytt rekord/)).not.toBeInTheDocument();
    expect(screen.getByText(/Ditt rekord: 0 av 4 poäng/)).toBeInTheDocument();
  });
});
