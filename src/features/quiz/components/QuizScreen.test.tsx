import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { QuizScreen } from './QuizScreen';

const words = [
  { es: 'ah, sí', sv: 'jaha' },
  { es: 'que', sv: 'som' },
];

describe('QuizScreen', () => {
  it('går igenom ett förhör med flerval, skrivsvar och resultat', async () => {
    const user = userEvent.setup();
    render(<QuizScreen title="Vecka 49" words={words} />);

    // Fråga 1: flerval (spanska → svenska)
    const prompt1 = screen.getByRole('heading', { level: 2 }).textContent!;
    const correct1 = words.find((w) => w.es === prompt1)!.sv;
    await user.click(screen.getByRole('button', { name: correct1 }));
    expect(screen.getByText('Rätt!')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Fortsätt' }));

    // Fråga 2: skrivsvar (svenska → spanska), utan accent och komma
    const prompt2 = screen.getByRole('heading', { level: 2 }).textContent!;
    const expected = words.find((w) => w.sv === prompt2)!.es;
    const typed = expected === 'ah, sí' ? 'ah si' : 'qué';
    await user.type(screen.getByRole('textbox'), `${typed}{Enter}`);
    expect(screen.getByText('Nästan! Halv poäng')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Visa resultat' })).toHaveFocus();
    await user.keyboard('{Enter}');

    expect(screen.getByRole('heading', { name: 'Vecka 49: resultat' })).toHaveFocus();
    expect(screen.getByText('1,5')).toBeInTheDocument();
  });
});
