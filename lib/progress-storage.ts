import { DEFAULT_PROGRESS, normalizeProgress, STORAGE_KEY, type UserProgress } from './progress';

let cache = DEFAULT_PROGRESS;
let hydrated = false;
const listeners = new Set<() => void>();

function hydrate(): UserProgress {
  if (hydrated || typeof window === 'undefined') return cache;
  hydrated = true;
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    cache = stored ? normalizeProgress(JSON.parse(stored)) : DEFAULT_PROGRESS;
  } catch {
    cache = DEFAULT_PROGRESS;
  }
  return cache;
}

export const progressStorage = {
  load(): UserProgress { return hydrate(); },
  save(progress: UserProgress): void {
    if (typeof window === 'undefined') return;
    cache = progress;
    hydrated = true;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    listeners.forEach((listener) => listener());
  },
  reset(): void {
    if (typeof window === 'undefined') return;
    cache = { ...DEFAULT_PROGRESS, started: {}, completed: [], likedVideos: [], savedVideos: [], comments: {}, activity: [...DEFAULT_PROGRESS.activity] };
    hydrated = true;
    window.localStorage.removeItem('ciencia-delas-progress-v1');
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cache));
    listeners.forEach((listener) => listener());
  },
  subscribe(listener: () => void) { listeners.add(listener); return () => listeners.delete(listener); },
  getSnapshot(): UserProgress { return hydrate(); },
  getServerSnapshot(): UserProgress { return DEFAULT_PROGRESS; },
};
