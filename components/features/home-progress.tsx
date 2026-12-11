'use client';

import { Flame, Star } from 'lucide-react';
import { useProgress } from '@/hooks/use-progress';

export function HomeProgress() {
  const { progress } = useProgress();
  return <aside className="progress-card" aria-label="Resumo do progresso"><div><Flame size={20} /><strong>{progress.streak} dias</strong><span>sequência atual</span></div><div><Star size={20} /><strong>{progress.xp.toLocaleString('pt-BR')} XP</strong><span>acumulados</span></div></aside>;
}
