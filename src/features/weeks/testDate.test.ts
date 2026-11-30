import { describe, expect, it } from 'vitest';
import { formatTestDate } from './testDate';

describe('formatTestDate', () => {
  it('visar veckodag, dag och månad', () => {
    expect(formatTestDate('2026-12-03')).toBe('torsdag 3 december');
  });
});
