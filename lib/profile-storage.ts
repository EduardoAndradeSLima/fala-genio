import { DEFAULT_PROFILE, normalizeProfile, PROFILE_STORAGE_KEY, type LocalProfile } from './profile';

let cache = DEFAULT_PROFILE;
let hydrated = false;
const listeners = new Set<() => void>();

function hydrate(): LocalProfile {
  if (hydrated || typeof window === 'undefined') return cache;
  hydrated = true;
  try {
    const stored = window.localStorage.getItem(PROFILE_STORAGE_KEY);
    cache = stored ? normalizeProfile(JSON.parse(stored)) : DEFAULT_PROFILE;
  } catch {
    cache = DEFAULT_PROFILE;
  }
  return cache;
}

export const profileStorage = {
  load(): LocalProfile { return hydrate(); },
  save(profile: LocalProfile): void {
    if (typeof window === 'undefined') return;
    cache = normalizeProfile(profile);
    hydrated = true;
    window.localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(cache));
    listeners.forEach((listener) => listener());
  },
  reset(): void {
    if (typeof window === 'undefined') return;
    cache = { ...DEFAULT_PROFILE };
    hydrated = true;
    window.localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(cache));
    listeners.forEach((listener) => listener());
  },
  subscribe(listener: () => void) { listeners.add(listener); return () => listeners.delete(listener); },
  getSnapshot(): LocalProfile { return hydrate(); },
  getServerSnapshot(): LocalProfile { return DEFAULT_PROFILE; },
};
