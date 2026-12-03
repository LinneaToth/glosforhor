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

export function getHighScore(weekId: string): HighScore | undefined {
  return parseHighScore(readItem(highScoreKey(weekId)));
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
  writeItem(highScoreKey(weekId), JSON.stringify(best));
  return { best, previous, isNewRecord: true };
}
