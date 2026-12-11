export type ChallengeRun = {
  current: number;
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

function dateKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function mondayKey(date: Date): string {
  const monday = new Date(date);
  const weekday = monday.getDay() || 7;
  monday.setDate(monday.getDate() - weekday + 1);
  return dateKey(monday);
}

export function awardChallenge(state: UserProgress, challengeId: string, xp: number, completedAt = new Date()): UserProgress {
  if (state.completed.includes(challengeId)) return state;
  const todayKey = dateKey(completedAt);
  const weekKey = mondayKey(completedAt);
  const today = completedAt.getDay();
  const activityIndex = today === 0 ? 6 : today - 1;
  const activity = state.activityWeek === weekKey ? [...state.activity] : [0, 0, 0, 0, 0, 0, 0];
  activity[activityIndex] = (activity[activityIndex] ?? 0) + 1;
  const yesterday = new Date(completedAt);
  yesterday.setDate(yesterday.getDate() - 1);
  const streak = state.lastActiveDate === todayKey ? state.streak : state.lastActiveDate === dateKey(yesterday) ? state.streak + 1 : 1;
  return {
    ...state,
    xp: state.xp + xp,
    streak,
    lastActiveDate: todayKey,
    activityWeek: weekKey,
    completed: [...state.completed, challengeId],
    started: Object.fromEntries(Object.entries(state.started).filter(([id]) => id !== challengeId)),
    activity,
  };
}

export function toggleValue(values: string[], id: string): string[] {
  return values.includes(id) ? values.filter((value) => value !== id) : [...values, id];
}
