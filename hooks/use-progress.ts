'use client';

import { useCallback, useSyncExternalStore } from 'react';
import { useStudyDay } from './use-study-day';
import { currentProgress, type UserProgress } from '@/lib/progress';
import { progressStorage } from '@/lib/progress-storage';

const subscribe = (listener: () => void) => progressStorage.subscribe(listener);
const getSnapshot = () => progressStorage.getSnapshot();
const getServerSnapshot = () => progressStorage.getServerSnapshot();

export function useProgress() {
  const progress = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const update = useCallback((recipe: (current: UserProgress) => UserProgress) => {
    progressStorage.save(recipe(progressStorage.getSnapshot()));
  }, []);
  const reset = useCallback(() => progressStorage.reset(), []);
  const ready = useSyncExternalStore(subscribe, progressStorage.isReady, () => false);
  const day = useStudyDay();
  return { progress: day ? currentProgress(progress, day) : progress, update, reset, ready, day };
}
