import { useMemo, useSyncExternalStore } from 'react';
import { parseHighScore, readHighScoreRaw, subscribe, type HighScore } from './highScores';

/**
 * Veckans sparade rekord, uppdateras direkt när ett nytt rekord sparas.
 * Snapshot är den råa strängen (stabil mellan renderingar), som tolkas här.
 */
export function useHighScore(weekId: string): HighScore | undefined {
  const raw = useSyncExternalStore(
    subscribe,
    () => readHighScoreRaw(weekId),
    () => null,
  );
  return useMemo(() => parseHighScore(raw), [raw]);
}
