import { afterEach, describe, expect, it, vi } from 'vitest';
import { beatsRecord, getHighScore, highScoreKey, recordScore, subscribe } from './highScores';

const WEEK = '2026-v49';

afterEach(() => {
  localStorage.clear();
  vi.restoreAllMocks();
});

describe('highScores', () => {
  it('sparar första resultatet som rekord, med halvpoäng', () => {
    const outcome = recordScore(WEEK, 9.5, 13, new Date('2026-12-01T10:00:00Z'));
    expect(outcome.isNewRecord).toBe(true);
    expect(outcome.previous).toBeUndefined();
    expect(getHighScore(WEEK)).toEqual({ score: 9.5, total: 13, achievedAt: '2026-12-01T10:00:00.000Z' });
  });

  it('behåller rekordet vid sämre eller lika resultat', () => {
    recordScore(WEEK, 10, 13);
    expect(recordScore(WEEK, 8, 13).isNewRecord).toBe(false);
    expect(recordScore(WEEK, 10, 13).isNewRecord).toBe(false);
    expect(getHighScore(WEEK)?.score).toBe(10);
  });

  it('ersätter rekordet vid bättre resultat och tål att köras två gånger', () => {
    recordScore(WEEK, 10, 13);
    const outcome = recordScore(WEEK, 11.5, 13);
    expect(outcome).toMatchObject({ isNewRecord: true, previous: { score: 10 } });
    expect(recordScore(WEEK, 11.5, 13).isNewRecord).toBe(false);
    expect(getHighScore(WEEK)?.score).toBe(11.5);
  });

  it('håller isär veckorna', () => {
    recordScore(WEEK, 5, 13);
    expect(getHighScore('2026-v50')).toBeUndefined();
  });

  it('jämför andel rätt när antalet glosor ändrats', () => {
    expect(beatsRecord(10, 12, { score: 10, total: 13, achievedAt: '' })).toBe(true);
    expect(beatsRecord(10, 14, { score: 10, total: 13, achievedAt: '' })).toBe(false);
  });

  it('ignorerar trasiga värden i lagringen', () => {
    localStorage.setItem(highScoreKey(WEEK), '{inte json');
    expect(getHighScore(WEEK)).toBeUndefined();
    localStorage.setItem(highScoreKey(WEEK), JSON.stringify({ score: 'tio', total: 13 }));
    expect(getHighScore(WEEK)).toBeUndefined();
  });

  it('fungerar utan att krascha när lagringen kastar fel', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('SecurityError');
    });
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('QuotaExceededError');
    });
    expect(getHighScore(WEEK)).toBeUndefined();
    expect(recordScore(WEEK, 5, 13).isNewRecord).toBe(true);
  });

  it('meddelar prenumeranter när ett rekord sparas', () => {
    const listener = vi.fn();
    const unsubscribe = subscribe(listener);
    recordScore(WEEK, 5, 13);
    recordScore(WEEK, 4, 13);
    expect(listener).toHaveBeenCalledTimes(1);
    unsubscribe();
  });
});
