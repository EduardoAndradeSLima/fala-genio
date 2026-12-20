import { challenges } from '../app/data/challenges.ts';

const dayMs = 86_400_000;
const brasilia = new Intl.DateTimeFormat('sv-SE', { timeZone: 'America/Sao_Paulo' });

export function studyDay(now: Date) {
  const date = brasilia.format(now);
  const epoch = Date.parse(date);
  const index = (new Date(epoch).getUTCDay() + 6) % 7;
  const shift = (days: number) => new Date(epoch + days * dayMs).toISOString().slice(0, 10);
  const deadline = Date.parse(shift(1) + 'T00:00:00-03:00');
  const minutes = Math.ceil((deadline - now.getTime()) / 60000);
  return {
    date, index, monday: shift(-index), yesterday: shift(-1),
    daily: challenges[(epoch / dayMs) % challenges.length],
    remaining: Math.floor(minutes / 60) + 'h ' + String(minutes % 60).padStart(2, '0') + 'min',
  };
}
