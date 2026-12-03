/**
 * Korta ljudsignaler genererade med Web Audio, så att ingen ljudfil behövs.
 * Saknar webbläsaren Web Audio blir det bara tyst.
 */

/** En ton: frekvens (Hz), start och längd i sekunder. */
interface Note {
  freq: number;
  at: number;
  length: number;
}

/** Rätt: två stigande toner (E6 → A6). Halvrätt: en enda, lite lägre ton. */
export const CHIMES = {
  correct: [
    { freq: 1318.5, at: 0, length: 0.25 },
    { freq: 1760, at: 0.09, length: 0.35 },
  ],
  almost: [{ freq: 1174.7, at: 0, length: 0.3 }],
} satisfies Record<string, Note[]>;

export type Chime = keyof typeof CHIMES;

/** Låg volym: plinget ska vara mjukt, inte skrämma. */
const VOLUME = 0.12;

let context: AudioContext | undefined;
/** Tidpunkt (performance.now) då det senaste plinget tystnat. */
let quietAt = 0;

function audio(): AudioContext | undefined {
  if (context) return context;
  const Ctor = typeof window !== 'undefined' ? window.AudioContext : undefined;
  if (!Ctor) return undefined;
  try {
    context = new Ctor();
  } catch {
    return undefined;
  }
  return context;
}

/** Hur länge ett pling låter, i sekunder. */
export function chimeLength(chime: Chime): number {
  return Math.max(...CHIMES[chime].map((n) => n.at + n.length));
}

/** Spelar ett pling. Anropa gärna direkt i en klick-/submit-händelse (krav i Safari). */
export function playChime(chime: Chime): void {
  const ctx = audio();
  if (!ctx) return;
  if (ctx.state === 'suspended') void ctx.resume();

  const start = ctx.currentTime + 0.01;
  for (const { freq, at, length } of CHIMES[chime]) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = freq;
    // Snabb insvängning och mjuk avklingning, som en liten klocka.
    gain.gain.setValueAtTime(0.0001, start + at);
    gain.gain.exponentialRampToValueAtTime(VOLUME, start + at + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + at + length);
    osc.connect(gain).connect(ctx.destination);
    osc.start(start + at);
    osc.stop(start + at + length + 0.02);
  }
  quietAt = performance.now() + chimeLength(chime) * 1000;
}

/** Millisekunder kvar tills pågående pling tystnat (0 om inget låter). */
export function chimeRemaining(): number {
  return Math.max(0, quietAt - performance.now());
}
