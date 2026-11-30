import type { Week } from './types';

/**
 * Alla veckor läses in automatiskt från src/data/weeks/<år>-v<vecka>.json.
 * En ny vecka = en ny fil, ingen kod behöver ändras.
 */
const modules = import.meta.glob<Week>('../../data/weeks/*.json', { eager: true, import: 'default' });

export const weeks: Week[] = Object.values(modules).sort((a, b) => b.year - a.year || b.week - a.week);

export function weekId(week: Pick<Week, 'year' | 'week'>): string {
  return `${week.year}-v${week.week}`;
}

export function latestWeek(): Week | undefined {
  return weeks[0];
}

export function findWeek(id: string): Week | undefined {
  return weeks.find((w) => weekId(w) === id);
}
