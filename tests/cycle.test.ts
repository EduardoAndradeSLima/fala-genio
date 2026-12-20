import { expect, it } from 'vitest';
import { studyDay } from '../lib/study-day';

it('vira a missão e o prazo à meia-noite de Brasília, inclusive na segunda', () => {
  const before = studyDay(new Date('2026-12-14T02:59:59Z'));
  const after = studyDay(new Date('2026-12-14T03:00:00Z'));
  expect(before.remaining).toBe('0h 01min');
  expect(after.remaining).toBe('24h 00min');
  expect(before.daily.id).not.toBe(after.daily.id);
  expect(after.monday).toBe('2026-12-14');
  expect(studyDay(new Date('2026-12-14T18:30:00Z')).remaining).toBe('8h 30min');
});

import { awardChallenge, challengeStatus, currentProgress, DEFAULT_PROGRESS } from '../lib/progress';
import { challenges } from '../app/data/challenges';

it('separa conclusão, revisão e nova missão e atualiza a semana sem gravação', () => {
  const now = new Date('2026-12-13T14:00:00Z');
  const day = studyDay(now);
  const { daily } = day;
  const finish = awardChallenge(DEFAULT_PROGRESS, daily.id, daily.xp, now);
  expect(challengeStatus(finish, daily, day)).toMatchObject({ percent: 100, action: 'Refazer desafio' });
  const review = { ...finish, started: { [daily.id]: { current: 0, correctCount: 0, answers: [] } } };
  expect(awardChallenge(review, daily.id, daily.xp, now)).toEqual(finish);
  const next = new Date(now.getTime() + challenges.length * 86400000);
  expect(currentProgress(finish, studyDay(next))).toMatchObject({ streak: 0, activity: [0,0,0,0,0,0,0] });
  const repeated = awardChallenge(finish, daily.id, daily.xp, next);
  expect(repeated.xp).toBe(2 * daily.xp);
  expect(repeated.completed).toEqual([daily.id]);
  expect(repeated.streak).toBe(1);
});
