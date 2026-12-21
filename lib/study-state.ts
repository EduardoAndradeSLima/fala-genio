import { isMessage, type Message, type Mode } from '../data/scientists.ts';
import type { UserProgress } from './progress.ts';

export type History = { mode: Mode; explain: Message[]; quiz: Message[] };
export type StudyDocument<T> = { version: number; value: T };
export const MAX_STUDY_BYTES = 220 * 1024;
const MAX_MODE_BYTES = 96 * 1024;
const MAX_MESSAGES = 100;
export const MAX_CHAT_MESSAGES = 15;

// Retain complete turns and reserve room for JSON escaping in Votrix's 64 KB body.
export function chatWindow(messages: Message[]) {
  const turns = messages.slice(-MAX_CHAT_MESSAGES);
  if (turns[0]?.role === 'assistant') turns.shift();
  while (turns.length > 1 && utf8.encode(JSON.stringify(turns)).length > 62000) {
    turns.splice(0, 2);
  }
  return turns;
}
const utf8 = new TextEncoder();

const record = (value: unknown): value is Record<string, unknown> =>
  !!value && typeof value === 'object' && !Array.isArray(value);
const integer = (value: unknown): value is number =>
  typeof value === 'number' && Number.isSafeInteger(value) && value >= 0;
const ids = (value: unknown) =>
  Array.isArray(value) && value.every(id => typeof id === 'string' && /^[a-z0-9-]{1,100}$/.test(id));
const validKeys = (value: Record<string, unknown>) => ids(Object.keys(value));

export function isProgress(value: unknown): value is UserProgress {
  if (!record(value)) return false;
  const { xp, streak, lastActiveDate, activityWeek, started, completed, likedVideos, savedVideos, comments, activity } = value;
  return integer(xp) && integer(streak)
    && (lastActiveDate === null || typeof lastActiveDate === 'string' && lastActiveDate.length <= 10)
    && typeof activityWeek === 'string' && activityWeek.length <= 10
    && (value.dailyDate === undefined || typeof value.dailyDate === 'string' && value.dailyDate.length === 10)
    && (value.submissions === undefined || record(value.submissions) && validKeys(value.submissions)
      && Object.values(value.submissions).every(entry => record(entry) && typeof entry.date === 'string'
        && entry.date.length === 10 && Array.isArray(entry.answers) && entry.answers.length <= 100 && entry.answers.every(integer)))
    && record(started) && validKeys(started) && Object.values(started).every(run =>
      record(run) && (run.selection === undefined || integer(run.selection)) && integer(run.current) && integer(run.correctCount)
      && Array.isArray(run.answers) && run.answers.length <= 100 && run.answers.every(integer))
    && ids(completed) && ids(likedVideos) && ids(savedVideos)
    && record(comments) && validKeys(comments) && Object.values(comments).every(list =>
      Array.isArray(list) && list.every(comment => typeof comment === 'string' && comment.length <= 500))
    && Array.isArray(activity) && activity.length === 7 && activity.every(integer);
}

export function isHistory(value: unknown): value is History {
  return record(value) && (value.mode === 'explain' || value.mode === 'quiz')
    && [value.explain, value.quiz].every(list => Array.isArray(list) && list.every(isMessage));
}

function recentMessages(messages: Message[]) {
  let bytes = 2;
  let first = messages.length;
  while (first > 0 && messages.length - first < MAX_MESSAGES) {
    bytes += utf8.encode(JSON.stringify(messages[first - 1])).length + 1;
    if (bytes > MAX_MODE_BYTES) break;
    first--;
  }
  return messages.slice(first);
}

export function compactHistory(history: History): History {
  return { ...history, explain: recentMessages(history.explain), quiz: recentMessages(history.quiz) };
}

export function readStudyDocument<T>(value: unknown, valid: (value: unknown) => value is T): StudyDocument<T> | null {
  if (!record(value) || !integer(value.version) || !valid(value.value)) return null;
  return { version: value.version, value: value.value };
}
