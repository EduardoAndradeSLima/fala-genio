import { DEFAULT_PROGRESS, normalizeProgress, STORAGE_KEY, type UserProgress } from './progress';
import { isProgress } from './study-state';
import { createStudyStorage } from './study-sync';

const storage = createStudyStorage<UserProgress>({
  key: STORAGE_KEY,
  path: '/api/study/progress',
  empty: DEFAULT_PROGRESS,
  isValue: isProgress,
  readLegacy(value) {
    if (!value || typeof value !== 'object' || !('xp' in value)) return null;
    const progress = normalizeProgress(value);
    return isProgress(progress) ? progress : null;
  },
});

export const progressStorage = {
  ...storage,
  reset() { storage.save(DEFAULT_PROGRESS); },
};
