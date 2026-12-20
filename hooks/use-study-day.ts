'use client';

import { useSyncExternalStore } from 'react';
import { studyDay } from '@/lib/study-day';

function subscribe(refresh: () => void) {
  let timer: ReturnType<typeof setTimeout>;
  function tick() {
    clearTimeout(timer);
    refresh();
    timer = setTimeout(tick, 60000 - Date.now() % 60000);
  }
  tick();
  document.addEventListener('visibilitychange', tick);
  window.addEventListener('pageshow', tick);
  return () => {
    clearTimeout(timer);
    document.removeEventListener('visibilitychange', tick);
    window.removeEventListener('pageshow', tick);
  };
}

export function useStudyDay() {
  const minute = useSyncExternalStore(subscribe, () => Math.floor(Date.now() / 60000), () => null);
  return minute === null ? null : studyDay(new Date(minute * 60000));
}
