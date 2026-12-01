import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { SpeakButton } from '../components/ui';
import { QuestionPrompt } from '../features/quiz/components/QuestionPrompt';
import type { TypedQuestion } from '../features/quiz/questions';
import { findVoice } from './speech';

const voice = (lang: string, localService = true) => ({ lang, localService, name: lang }) as SpeechSynthesisVoice;

class FakeUtterance {
  lang = '';
  voice: SpeechSynthesisVoice | null = null;
  rate = 1;
  text: string;
  constructor(text: string) {
    this.text = text;
  }
}

function installSpeech(voices: SpeechSynthesisVoice[]) {
  const synth = {
    getVoices: () => voices,
    speak: vi.fn(),
    cancel: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  };
  vi.stubGlobal('speechSynthesis', synth);
  vi.stubGlobal('SpeechSynthesisUtterance', FakeUtterance);
  return synth;
}

describe('findVoice', () => {
  it('väljer exakt språk före annan variant och klarar understreck', () => {
    const voices = [voice('es-MX'), voice('es_ES'), voice('sv-SE')];
    expect(findVoice(voices, 'es-ES')?.lang).toBe('es_ES');
    expect(findVoice([voice('es-MX')], 'es-ES')?.lang).toBe('es-MX');
    expect(findVoice([voice('en-US')], 'sv-SE')).toBeUndefined();
  });
});

describe('SpeakButton', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('läser upp texten med uttryckligt språk och röst', async () => {
    const synth = installSpeech([voice('sv-SE'), voice('es-ES')]);
    render(<SpeakButton text="hermano" lang="es-ES" label="Lyssna" />);
    await userEvent.click(screen.getByRole('button', { name: 'Lyssna' }));

    const [utterance] = synth.speak.mock.calls[0] as [FakeUtterance];
    expect(utterance.text).toBe('hermano');
    expect(utterance.lang).toBe('es-ES');
    expect(utterance.voice?.lang).toBe('es-ES');
  });

  it('döljs när enheten saknar röst för språket', () => {
    installSpeech([voice('en-US')]);
    render(<SpeakButton text="hermano" lang="es-ES" label="Lyssna" />);
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('döljs när webbläsaren saknar talsyntes', () => {
    render(<SpeakButton text="hermano" lang="es-ES" label="Lyssna" />);
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });
});

describe('uppläsning i skrivfrågor', () => {
  beforeEach(() => installSpeech([voice('sv-SE'), voice('es-ES')]));
  afterEach(() => vi.unstubAllGlobals());

  it('läser bara upp frågeordet, aldrig svaret', async () => {
    const question: TypedQuestion = {
      id: '1',
      kind: 'typed',
      from: 'sv',
      to: 'es',
      prompt: 'bror',
      answer: 'hermano',
      accepted: ['hermano'],
    };
    render(<QuestionPrompt question={question} />);
    const buttons = screen.getAllByRole('button');
    expect(buttons).toHaveLength(1);
    await userEvent.click(buttons[0]);
    const [utterance] = (window.speechSynthesis.speak as ReturnType<typeof vi.fn>).mock.calls[0] as [FakeUtterance];
    expect(utterance.text).toBe('bror');
    expect(utterance.lang).toBe('sv-SE');
  });
});
