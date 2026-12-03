import { describe, expect, it } from 'vitest';
import { grade } from './grading';

describe('grade', () => {
  it('ger hel poäng för exakt svar', () => {
    expect(grade('la playa', 'la playa')).toEqual({ verdict: 'correct', points: 1 });
  });

  it('bryr sig inte om versaler och extra mellanslag', () => {
    expect(grade('  Ah,   SÍ ', 'ah, sí').verdict).toBe('correct');
  });

  it('ger halv poäng när bara accenter saknas', () => {
    expect(grade('ah si', 'ah, sí')).toEqual({ verdict: 'almost', points: 0.5 });
    expect(grade('espanol', 'español').verdict).toBe('almost');
    expect(grade('como estas', '¿cómo estás?').verdict).toBe('almost');
  });

  it('godtar alla alternativ', () => {
    expect(grade('ett', ['en', 'ett']).verdict).toBe('correct');
  });

  it('ger noll för fel eller tomt svar', () => {
    expect(grade('hermana', 'hermano').verdict).toBe('wrong');
    expect(grade('   ', 'que').verdict).toBe('wrong');
  });
});

describe('grade, siffror', () => {
  it('ger halv poäng för dieciseis utan accent', () => {
    expect(grade('dieciséis', 'dieciséis').verdict).toBe('correct');
    expect(grade('dieciseis', 'dieciséis')).toEqual({ verdict: 'almost', points: 0.5 });
  });
});
