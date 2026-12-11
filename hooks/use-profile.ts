'use client';

import { useCallback, useSyncExternalStore } from 'react';
import type { LocalProfile } from '@/lib/profile';
import { profileStorage } from '@/lib/profile-storage';

const subscribe = (listener: () => void) => profileStorage.subscribe(listener);
const getSnapshot = () => profileStorage.getSnapshot();
const getServerSnapshot = () => profileStorage.getServerSnapshot();

export function useProfile() {
  const profile = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const update = useCallback((recipe: (current: LocalProfile) => LocalProfile) => {
    profileStorage.save(recipe(profileStorage.getSnapshot()));
  }, []);
  const reset = useCallback(() => profileStorage.reset(), []);
  return { profile, update, reset };
}
