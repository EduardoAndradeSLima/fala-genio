import { describe, expect, it } from 'vitest';
import { awardChallenge, DEFAULT_PROGRESS, normalizeProgress, toggleValue } from '../lib/progress';

describe('progresso e persistência', () => {
  it('normaliza dados parciais recuperados do armazenamento', () => {
    const restored = normalizeProgress({ xp: 3000, started: { quiz: { current: 2, answers: [0, 1], correctCount: 1 } } });
    expect(restored.xp).toBe(3000);
    expect(restored.started.quiz.current).toBe(2);
    expect(restored.activity).toHaveLength(7);
  });

  it('concede XP uma única vez ao concluir um desafio', () => {
    const fresh = { ...DEFAULT_PROGRESS, completed: [] };
    const completed = awardChallenge(fresh, 'teste', 180, new Date(Date.UTC(2026, 8, 7, 12)));
    expect(completed.xp).toBe(fresh.xp + 180);
    expect(completed.streak).toBe(1);
    expect(completed.activity[0]).toBe(1);
    expect(awardChallenge(completed, 'teste', 180, new Date(Date.UTC(2026, 8, 7, 12))).xp).toBe(completed.xp);
  });

  it('começa zerado e calcula uma sequência em dias consecutivos', () => {
    expect(DEFAULT_PROGRESS).toMatchObject({ xp: 0, streak: 0, started: {}, completed: [], activity: [0, 0, 0, 0, 0, 0, 0] });
    const first = awardChallenge(DEFAULT_PROGRESS, 'um', 100, new Date(Date.UTC(2026, 8, 7, 12)));
    const second = awardChallenge(first, 'dois', 100, new Date(Date.UTC(2026, 8, 8, 12)));
    expect(second.streak).toBe(2);
  });

  it('alterna curtidas e itens salvos sem duplicar ids', () => {
    expect(toggleValue([], 'video-1')).toEqual(['video-1']);
    expect(toggleValue(['video-1'], 'video-1')).toEqual([]);
  });
});
