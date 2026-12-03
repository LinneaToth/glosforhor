import { useMemo, useSyncExternalStore } from 'react';
import { chimeRemaining } from './sound';

/**
 * Talsyntes med webbläsarens inbyggda Web Speech API. Språket sätts alltid
 * uttryckligen (t.ex. "es-ES"), så webbläsaren behöver aldrig gissa.
 */

const NO_VOICES: readonly SpeechSynthesisVoice[] = [];
let cache: readonly SpeechSynthesisVoice[] = NO_VOICES;

function synth(): SpeechSynthesis | undefined {
  return typeof window !== 'undefined' && 'speechSynthesis' in window ? window.speechSynthesis : undefined;
}

function readVoices(): readonly SpeechSynthesisVoice[] {
  const voices = synth()?.getVoices() ?? [];
  // Behåll samma referens så länge listan inte ändrats (krav för useSyncExternalStore).
  if (voices.length !== cache.length || voices.some((v, i) => v !== cache[i])) {
    cache = voices.length ? voices : NO_VOICES;
  }
  return cache;
}

function subscribe(onChange: () => void) {
  const s = synth();
  // Rösterna laddas asynkront i Chrome; listan fylls på via "voiceschanged".
  s?.addEventListener('voiceschanged', onChange);
  return () => s?.removeEventListener('voiceschanged', onChange);
}

const normalize = (lang: string) => lang.replace('_', '-').toLowerCase();

/** Bästa rösten för språket: exakt match (es-ES) först, annars samma språk (es-MX). */
export function findVoice(voices: readonly SpeechSynthesisVoice[], lang: string): SpeechSynthesisVoice | undefined {
  const wanted = normalize(lang);
  const base = wanted.split('-')[0];
  const candidates = voices.filter((v) => normalize(v.lang) === wanted || normalize(v.lang).split('-')[0] === base);
  return (
    candidates.find((v) => normalize(v.lang) === wanted && v.localService) ??
    candidates.find((v) => normalize(v.lang) === wanted) ??
    candidates[0]
  );
}

export interface Speech {
  /** false om webbläsaren saknar talsyntes eller röst för språket */
  available: boolean;
  speak: (text: string) => void;
}

/** Läser upp text på ett givet språk (BCP 47, t.ex. "sv-SE"). */
export function useSpeech(lang: string): Speech {
  const voices = useSyncExternalStore(subscribe, readVoices, () => NO_VOICES);
  const voice = useMemo(() => findVoice(voices, lang), [voices, lang]);

  return useMemo(
    () => ({
      available: voice !== undefined,
      speak(text: string) {
        const s = synth();
        if (!s || !voice) return;
        s.cancel(); // avbryt pågående uppläsning så att klick inte köas
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = voice.lang || lang;
        utterance.voice = voice;
        utterance.rate = 0.9; // lite långsammare, för den som lär sig
        // Pling först: låter ett pling fortfarande väntar uppläsningen tills det tystnat.
        const wait = chimeRemaining();
        if (wait > 0) setTimeout(() => s.speak(utterance), wait);
        else s.speak(utterance);
      },
    }),
    [voice, lang],
  );
}
