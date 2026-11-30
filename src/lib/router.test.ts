import { describe, expect, it } from 'vitest';
import { parseRoute, paths } from './router';

describe('parseRoute', () => {
  it('tolkar alla vägar', () => {
    expect(parseRoute('')).toEqual({ name: 'home' });
    expect(parseRoute(paths.home())).toEqual({ name: 'home' });
    expect(parseRoute(paths.archive())).toEqual({ name: 'archive' });
    expect(parseRoute(paths.quiz('2026-v49'))).toEqual({ name: 'quiz', weekId: '2026-v49' });
    expect(parseRoute('#/okänd')).toEqual({ name: 'notFound' });
  });
});
