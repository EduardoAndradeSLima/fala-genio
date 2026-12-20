import { readStudyDocument, type StudyDocument } from './study-state';

type StudyFetch = typeof fetch;
type SessionState = { task?: Promise<void> };
const session: SessionState = {};
const inFlight = new Set<Promise<void>>();
let leaving = false;

async function openSession(request: StudyFetch) {
  if (!session.task) {
    const open = async () => {
      const response = await request('/api/study/session', { cache: 'no-store', signal: AbortSignal.timeout(8_000) });
      if (!response.ok) throw new Error('Sessão indisponível.');
    };
    // Serializa a primeira emissão do cookie entre abas na mesma origem.
    session.task = Promise.resolve(navigator.locks ? navigator.locks.request('fg-open-study', open) : open()).catch(error => {
      session.task = undefined;
      throw error;
    });
  }
  return session.task;
}

export async function endStudySession() {
  leaving = true;
  try {
    await Promise.allSettled(inFlight);
    const response = await fetch('/api/study/session', { method: 'DELETE', signal: AbortSignal.timeout(8_000) });
    if (!response.ok) throw new Error('Não foi possível encerrar a sessão.');
    session.task = undefined;
  } finally {
    leaving = false;
  }
}

type StorageOptions<T> = {
  key: string;
  path: string;
  empty: T;
  isValue: (value: unknown) => value is T;
  readLegacy: (value: unknown) => T | null;
  prepare?: (value: T) => T;
};

export function createStudyStorage<T>({ key, path, empty, isValue, readLegacy, prepare = value => value }: StorageOptions<T>) {
  let document: StudyDocument<T> | null = null;
  let hydrated = false;
  let running: Promise<void> | undefined;
  let requested = false;
  let retry: ReturnType<typeof setTimeout> | undefined;
  const listeners = new Set<() => void>();

  function hydrate() {
    if (hydrated || typeof window === 'undefined') return;
    hydrated = true;
    document = null;
    try {
      const raw = window.localStorage.getItem(key);
      if (raw === null) return;
      const value: unknown = JSON.parse(raw);
      const stored = readStudyDocument(value, isValue);
      const legacy = !stored && readLegacy(value);
      document = stored || (legacy ? { version: 0, value: prepare(legacy) } : null);
    } catch { /* Browsers can block access to local storage. */ }
  }

  function cache(next: StudyDocument<T> | null) {
    document = next;
    hydrated = true;
    let saved = true;
    try {
      if (next) window.localStorage.setItem(key, JSON.stringify(next));
      else window.localStorage.removeItem(key);
    } catch { saved = false; }
    listeners.forEach(listener => listener());
    return saved;
  }

  async function call(method: 'GET' | 'PUT', body?: string) {
    return fetch(path, {
      method, cache: 'no-store', signal: AbortSignal.timeout(8_000),
      ...(body ? { body, headers: { 'Content-Type': 'application/json' }, keepalive: new Blob([body]).size < 60_000 } : {}),
    });
  }

  async function syncOnce() {
    await openSession(fetch);
    let response = await call('GET');
    if (response.status === 401) {
      session.task = undefined;
      await openSession(fetch);
      response = await call('GET');
    }
    if (!response.ok) throw new Error('Leitura remota indisponível.');
    const remote = readStudyDocument(await response.json(), isValue);
    if (remote && (!document || remote.version > document.version)) cache(remote);
    if (!document || remote && remote.version >= document.version || leaving) return;
    const outgoing = { ...document, value: prepare(document.value) };
    response = await call('PUT', JSON.stringify(outgoing));
    if (!response.ok) throw new Error('Gravação remota indisponível.');
    if (path === '/api/study/progress') window.dispatchEvent(new Event('fg-progress-saved'));
    const confirmed = readStudyDocument(await response.json(), isValue);
    if (confirmed && document && confirmed.version >= document.version && confirmed.version > outgoing.version) cache(confirmed);
  }

  let ready = false;
  function sync() {
    if (typeof window === 'undefined' || leaving) return;
    hydrate();
    requested = true;
    if (running) return;
    if (retry) clearTimeout(retry);
    retry = undefined;
    const work = (async () => {
      while (requested && !leaving) {
        requested = false;
        await syncOnce();
      }
    })().catch(() => {
      if (!leaving && listeners.size) retry = setTimeout(sync, 15_000);
    }).finally(() => {
      running = undefined;
      inFlight.delete(work);
      if (!ready) {
        ready = true;
        listeners.forEach(listener => listener());
      }
    });
    running = work;
    inFlight.add(work);
  }

  function onStorage(event: StorageEvent) {
    if (event.key !== key && event.key !== null) return;
    hydrated = false;
    hydrate();
    listeners.forEach(listener => listener());
  }

  return {
    getSnapshot(this: void) { hydrate(); return document?.value ?? empty; },
    getServerSnapshot: () => empty,
    isReady: () => ready,
    subscribe(this: void, listener: () => void) {
      if (!listeners.size) {
        window.addEventListener('storage', onStorage);
        window.addEventListener('online', sync);
        sync();
      }
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
        if (!listeners.size) {
          window.removeEventListener('storage', onStorage);
          window.removeEventListener('online', sync);
          if (retry) clearTimeout(retry);
        }
      };
    },
    save(value: T) {
      hydrate();
      const version = Math.max(Date.now() * 1000 + Math.floor(Math.random() * 1000), (document?.version ?? 0) + 1);
      const saved = cache({ version, value: prepare(value) });
      sync();
      return saved;
    },
    clear() { cache(null); },
  };
}
