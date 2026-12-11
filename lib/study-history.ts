import { isMessage, type Message, type Mode } from '@/data/scientists';
export type History = { mode: Mode; explain: Message[]; quiz: Message[] };
const key = (slug: string) => 'ciencia-delas:chat:v1:' + slug;
export const empty = (): History => ({ mode: 'explain', explain: [], quiz: [] });
export function readHistory(slug: string): History {
  try {
    const saved = JSON.parse(localStorage.getItem(key(slug)) ?? 'null');
    if (saved && ['explain','quiz'].includes(saved.mode) &&
      [saved.explain, saved.quiz].every(list => Array.isArray(list) && list.every(isMessage))) return saved;
  } catch { /* Storage can be unavailable in private browsing. */ }
  return empty();
}
export function saveHistory(slug: string, history: History) {
  try { localStorage.setItem(key(slug), JSON.stringify(history)); return true; }
  catch { return false; }
}
