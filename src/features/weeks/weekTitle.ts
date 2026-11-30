import type { Week } from './types';

export function weekTitle(week: Pick<Week, 'week'>): string {
  return `Vecka ${week.week}`;
}
