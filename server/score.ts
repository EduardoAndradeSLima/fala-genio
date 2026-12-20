import { challenges } from '../app/data/challenges.ts';
import { studyDay } from '../lib/study-day.ts';
import type { UserProgress } from '../lib/progress.ts';

export type Standing = {
  joined: boolean;
  week: string;
  points: number;
  completed: string[];
  dailyDate: string;
};

export function verifiedScore(previous: Standing | undefined, progress: UserProgress, now: Date): Standing {
  const day = studyDay(now);
  const result: Standing = {
    joined: previous?.joined ?? false,
    week: day.monday,
    points: previous?.week === day.monday ? previous.points : 0,
    completed: [...(previous?.completed ?? [])],
    dailyDate: previous?.dailyDate ?? '',
  };
  for (const challenge of challenges) {
    const entry = progress.submissions?.[challenge.id];
    if (!entry || entry.date !== day.date || entry.answers.length !== challenge.questions.length) continue;
    const daily = day.daily.id === challenge.id;
    const completed = result.completed.includes(challenge.id);
    if (daily ? result.dailyDate === day.date : completed) continue;
    if (!challenge.questions.every((q, i) => Number.isInteger(entry.answers[i]) && q.options[entry.answers[i]] !== undefined)) continue;
    const correct = challenge.questions.filter((q, i) => entry.answers[i] === q.correct).length;
    result.points += Math.round(challenge.xp * correct / challenge.questions.length);
    if (!completed) result.completed.push(challenge.id);
    if (daily) result.dailyDate = day.date;
  }
  return result;
}
