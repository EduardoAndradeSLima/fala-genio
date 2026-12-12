import { availableTutors } from '@/data/study-topics';
import { compactHistory, isHistory, type History } from './study-state';
import { createStudyStorage } from './study-sync';

const histories = new Map(availableTutors.map(({ slug }) => [slug, createStudyStorage<History>({
  key: 'ciencia-delas:chat:v1:' + slug,
  path: '/api/study/history/' + slug,
  empty: { mode: 'explain', explain: [], quiz: [] },
  isValue: isHistory,
  readLegacy: value => isHistory(value) ? value : null,
  prepare: compactHistory,
})]));

export function historyStorage(slug: string) {
  const storage = histories.get(slug);
  if (!storage) throw new Error('Matéria não encontrada.');
  return storage;
}

export function subscribeToHistories(listener: () => void) {
  const stops = Array.from(histories.values(), storage => storage.subscribe(listener));
  return () => stops.forEach(stop => stop());
}

export function activeHistorySlugs() {
  return Array.from(histories).filter(([, storage]) => {
    const history = storage.getSnapshot();
    return history.explain.length || history.quiz.length;
  }).map(([slug]) => slug).join(',');
}

export function clearHistories() {
  for (const storage of histories.values()) storage.clear();
}
