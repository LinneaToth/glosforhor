import { describe, expect, it } from 'vitest';
import { formatWeekRange, isoWeekStart } from './isoWeek';

describe('isoWeekStart', () => {
  it('räknar fram måndagen i veckan', () => {
    expect(isoWeekStart(2026, 49).toISOString().slice(0, 10)).toBe('2026-11-30');
    expect(isoWeekStart(2026, 1).toISOString().slice(0, 10)).toBe('2025-12-29');
  });

  it('formaterar veckans datum', () => {
    expect(formatWeekRange(2026, 49)).toMatch(/^30 nov\.?–6 dec\.?$/);
  });
});
