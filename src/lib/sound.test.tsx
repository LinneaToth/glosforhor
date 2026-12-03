import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { WordPair } from '../features/weeks/types';
import { QuizScreen } from '../features/quiz/components/QuizScreen';
import { chimeLength, chimeRemaining, playChime } from './sound';

/** Startade toner. Delas mellan tester eftersom ljudmodulen återanvänder sin AudioContext. */
const started: number[] = [];

/** Minimal fejkad AudioContext som räknar hur många toner som startas. */
function installAudio() {
  started.length = 0;
  const param = { value: 0, setValueAtTime: vi.fn(), exponentialRampToValueAtTime: vi.fn() };
  class FakeAudioContext {
    state = 'running';
    currentTime = 0;
    destination = {};
    resume = vi.fn();
    createGain() {
      return { gain: param, connect: (n: unknown) => n };
    }
    createOscillator() {
      return {
        type: '',
        frequency: { value: 0 },
        connect: (n: unknown) => n,
        start: () => started.push(1),
        stop: vi.fn(),
      };
    }
  }
  vi.stubGlobal('AudioContext', FakeAudioContext);
  return started;
}

describe('playChime', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('är tyst utan Web Audio', () => {
    vi.stubGlobal('AudioContext', undefined);
    expect(() => playChime('correct')).not.toThrow();
  });

  it('är kort, och uppläsning väntar tills plinget tystnat', () => {
    installAudio();
    expect(chimeLength('correct')).toBeLessThan(0.5);
    playChime('correct');
    expect(chimeRemaining()).toBeGreaterThan(0);
  });
});

const words: WordPair[] = [
  { es: 'hermano', sv: 'bror' },
  { es: 'que', sv: 'som' },
  { es: 'la playa', sv: 'stranden' },
  { es: 'Suecia', sv: 'Sverige' },
];

/** Svarar på första frågan, rätt eller fel, med mus eller tangentbord beroende på frågetyp. */
async function answerFirst(correct: boolean) {
  const user = userEvent.setup();
  render(<QuizScreen weekId="2026-v49" title="Vecka 49" words={words} />);
  const prompt = screen.getByRole('heading', { level: 2 }).textContent!;
  const word = words.find((w) => w.es === prompt || w.sv === prompt)!;
  const textbox = screen.queryByRole('textbox');
  if (textbox) {
    const lang = textbox.getAttribute('lang') as 'es' | 'sv';
    await user.type(textbox, `${correct ? (word[lang] as string) : 'xyz'}{Enter}`);
  } else {
    const target = (word.es === prompt ? word.sv : word.es) as string;
    const options = screen.getAllByRole('button').filter((b) => b.closest('ul'));
    await user.click(options.find((b) => (b.textContent === target) === correct)!);
  }
}

describe('pling i förhöret', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('plingar vid rätt svar', async () => {
    const started = installAudio();
    await answerFirst(true);
    expect(screen.getByText('Rätt!')).toBeInTheDocument();
    expect(started.length).toBe(2);
  });

  it('är tyst vid fel svar', async () => {
    const started = installAudio();
    await answerFirst(false);
    expect(screen.getByText('Inte riktigt')).toBeInTheDocument();
    expect(started).toHaveLength(0);
  });
});
