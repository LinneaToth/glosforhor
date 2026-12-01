import { readItem, writeItem } from '../../lib/storage';

/** Bästa resultatet för en vecka. Poäng kan vara decimaltal (halvpoäng). */
export interface HighScore {
  score: number;
  total: number;
  /** När rekordet sattes, ISO 8601 */
  achievedAt: string;
}

export interface RecordOutcome {
  best: HighScore;
  /** Rekordet innan det här försöket, om det fanns något. */
  previous: HighScore | undefined;
  isNewRecord: boolean;
}

const KEY_PREFIX = 'glosforhor:highscore:';
const listeners = new Set<() => void>();

export const highScoreKey = (weekId: string) => KEY_PREFIX + weekId;

export function parseHighScore(raw: string | null): HighScore | undefined {
  if (!raw) return undefined;
  try {
    const value: unknown = JSON.parse(raw);
    if (!value || typeof value !== 'object') return undefined;
    const { score, total, achievedAt } = value as Record<string, unknown>;
    if (typeof score !== 'number' || typeof total !== 'number' || !(total > 0) || score < 0) return undefined;
    return { score, total, achievedAt: typeof achievedAt === 'string' ? achievedAt : '' };
  } catch {
    return undefined;
  }
}

export function readHighScoreRaw(weekId: string): string | null {
  return readItem(highScoreKey(weekId));
}

export function getHighScore(weekId: string): HighScore | undefined {
  return parseHighScore(readHighScoreRaw(weekId));
}

/**
 * Slår resultatet rekordet? Jämför andel rätt, så att det blir rättvist även
 * om veckans antal glosor ändras. Lika bra räknas inte som nytt rekord.
 */
export function beatsRecord(score: number, total: number, previous: HighScore | undefined): boolean {
  if (total <= 0) return false;
  return !previous || score / total > previous.score / previous.total;
}

/**
 * Sparar resultatet om det slår rekordet. Idempotent: samma resultat två
 * gånger ger samma rekord, så det tål att React kör effekter dubbelt.
 */
export function recordScore(weekId: string, score: number, total: number, now = new Date()): RecordOutcome {
  const previous = getHighScore(weekId);
  if (!beatsRecord(score, total, previous)) {
    return { best: previous ?? { score, total, achievedAt: '' }, previous, isNewRecord: false };
  }

  const best: HighScore = { score, total, achievedAt: now.toISOString() };
  if (writeItem(highScoreKey(weekId), JSON.stringify(best))) notify();
  return { best, previous, isNewRecord: true };
}

function notify() {
  listeners.forEach((listener) => listener());
}

/** För useSyncExternalStore: lyssnar på ändringar i den här fliken och i andra flikar. */
export function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key === null || event.key.startsWith(KEY_PREFIX)) listener();
  };
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener('storage', onStorage);
  };
}
