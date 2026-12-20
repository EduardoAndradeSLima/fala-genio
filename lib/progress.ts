import { studyDay } from './study-day.ts';
import type { Challenge } from '../app/data/challenges.ts';
export type ChallengeRun = {
  current: number;
  selection?: number;
  answers: number[];
  correctCount: number;
};

export type UserProgress = {
  xp: number;
  streak: number;
  lastActiveDate: string | null;
  activityWeek: string;
  started: Record<string, ChallengeRun>;
  completed: string[];
  dailyDate?: string;
  submissions?: Record<string, { date: string; answers: number[] }>;
  likedVideos: string[];
  savedVideos: string[];
  comments: Record<string, string[]>;
  activity: number[];
};

export const DEFAULT_PROGRESS: UserProgress = {
  xp: 0,
  streak: 0,
  lastActiveDate: null,
  activityWeek: '',
  started: {},
  completed: [],
  likedVideos: [],
  savedVideos: [],
  comments: {},
  activity: [0, 0, 0, 0, 0, 0, 0],
};

export const STORAGE_KEY = 'ciencia-delas-progress-v2';

export function normalizeProgress(value: unknown): UserProgress {
  if (!value || typeof value !== 'object') return DEFAULT_PROGRESS;
  const candidate = value as Partial<UserProgress>;
  return {
    ...DEFAULT_PROGRESS,
    ...candidate,
    xp: typeof candidate.xp === 'number' && candidate.xp >= 0 ? candidate.xp : 0,
    streak: typeof candidate.streak === 'number' && candidate.streak >= 0 ? candidate.streak : 0,
    lastActiveDate: typeof candidate.lastActiveDate === 'string' ? candidate.lastActiveDate : null,
    activityWeek: typeof candidate.activityWeek === 'string' ? candidate.activityWeek : '',
    started: candidate.started ?? {},
    completed: Array.isArray(candidate.completed) ? candidate.completed : [],
    likedVideos: Array.isArray(candidate.likedVideos) ? candidate.likedVideos : [],
    savedVideos: Array.isArray(candidate.savedVideos) ? candidate.savedVideos : [],
    comments: candidate.comments ?? {},
    activity: Array.isArray(candidate.activity) && candidate.activity.length === 7 ? candidate.activity.map((value) => typeof value === 'number' && value >= 0 ? value : 0) : DEFAULT_PROGRESS.activity,
  };
}

export function currentProgress(state: UserProgress, day: ReturnType<typeof studyDay>) {
  const active = state.lastActiveDate === day.date || state.lastActiveDate === day.yesterday;
  return {
    ...state,
    streak: active ? state.streak : 0,
    activity: state.activityWeek === day.monday ? state.activity : DEFAULT_PROGRESS.activity,
  };
}

export function challengeStatus(state: UserProgress, challenge: Challenge, day: ReturnType<typeof studyDay>) {
  const run = state.started[challenge.id];
  const daily = challenge.id === day.daily.id;
  const done = daily ? state.dailyDate === day.date : state.completed.includes(challenge.id);
  const total = challenge.questions.length;
  const count = run ? run.answers.length : done ? total : 0;
  const action = run ? 'Continuar desafio' : done ? 'Refazer desafio' : 'Começar desafio';
  const reward = done ? 'Revisão sem XP' : '+' + challenge.xp + ' XP';
  return {
    done, count, action, reward, percent: Math.round(count * 100 / total),
    href: '/quiz?desafio=' + challenge.id,
    details: total + ' perguntas · ' + challenge.minutes + ' min · ' + reward,
  };
}

export function awardChallenge(state: UserProgress, challengeId: string, xp: number, completedAt = new Date()): UserProgress {
  const day = studyDay(completedAt);
  const started = { ...state.started };
  delete started[challengeId];
  const daily = challengeId === day.daily.id;
  const previous = state.completed.includes(challengeId);
  if (daily ? state.dailyDate === day.date : previous) return { ...state, started };
  const activity = [...currentProgress(state, day).activity];
  activity[day.index]++;
  const streak = state.lastActiveDate === day.date ? state.streak :
    state.lastActiveDate === day.yesterday ? state.streak + 1 : 1;
  return {
    ...state, started, activity, streak,
    submissions: state.started[challengeId] ? {
      ...state.submissions,
      [challengeId]: { date: day.date, answers: state.started[challengeId].answers },
    } : state.submissions,
    xp: state.xp + xp,
    lastActiveDate: day.date,
    activityWeek: day.monday,
    dailyDate: daily ? day.date : state.dailyDate,
    completed: previous ? state.completed : [...state.completed, challengeId],
  };
}

export function toggleValue(values: string[], id: string): string[] {
  return values.includes(id) ? values.filter((value) => value !== id) : [...values, id];
}
