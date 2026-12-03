import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import axe from 'axe-core';
import { describe, expect, it } from 'vitest';
import App from '../App';
import { recordScore } from '../features/highScores/highScores';
import { latestWeek, weekId } from '../features/weeks/weeks';

/**
 * Automatisk WCAG-kontroll med axe-core. Kontrast kan inte mätas i jsdom;
 * den kontrolleras i webbläsare och genom tokens (se tokens.css).
 */
async function expectNoViolations(container: HTMLElement) {
  const result = await axe.run(container, {
    runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'],
    rules: { 'color-contrast': { enabled: false } },
  });
  expect(result.violations.map((v) => `${v.id}: ${v.help}`)).toEqual([]);
}

function visit(hash: string) {
  window.location.hash = hash;
  return render(<App />);
}

describe('tillgänglighet', () => {
  it('startsidan', async () => {
    const { container } = visit('#/');
    await expectNoViolations(container);
  });

  it('startsidan med sparat rekord', async () => {
    const latest = latestWeek()!;
    recordScore(weekId(latest), 5.5, latest.words.length);
    const { container } = visit('#/');
    expect(screen.getByText(new RegExp(`Ditt rekord: 5,5 av ${latest.words.length} poäng`))).toBeInTheDocument();
    await expectNoViolations(container);
  });

  it('arkivet', async () => {
    const { container } = visit('#/arkiv');
    await expectNoViolations(container);
  });

  it('förhöret med återkoppling', async () => {
    const user = userEvent.setup();
    const { container } = visit('#/vecka/2026-v49');
    await expectNoViolations(container);

    await user.click(screen.getAllByRole('button', { name: /./ }).find((b) => b.closest('ul'))!);
    await expectNoViolations(container);
  });
});
