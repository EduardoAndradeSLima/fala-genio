'use client';

import { useCallback, useEffect, useState } from 'react';

type Board = {
  week: string;
  joined: boolean;
  points: number;
  rows: { place: number; points: number; alias: string; own: boolean }[];
};

export function WeeklyRanking({ week }: { week: string }) {
  const [board, setBoard] = useState<Board>();
  const [error, setError] = useState(false);
  const [saving, setSaving] = useState(false);

  const refresh = useCallback(async (signal: AbortSignal) => {
    try {
      const response = await fetch('/api/study/ranking', { signal, cache: 'no-store' });
      if (!response.ok) throw new Error();
      const data: Board = await response.json();
      if (!signal.aborted) {
        setBoard(data);
        setError(false);
      }
    } catch {
      if (!signal.aborted) setError(true);
    }
  }, []);

  useEffect(() => {
    if (saving) return;
    let controller: AbortController;
    function reload() {
      controller?.abort();
      controller = new AbortController();
      void refresh(controller.signal);
    }
    reload();
    const timer = setInterval(reload, 60000);
    window.addEventListener('online', reload);
    window.addEventListener('focus', reload);
    window.addEventListener('fg-progress-saved', reload);
    return () => {
      controller.abort();
      clearInterval(timer);
      window.removeEventListener('online', reload);
      window.removeEventListener('focus', reload);
      window.removeEventListener('fg-progress-saved', reload);
    };
  }, [refresh, week, saving]);

  async function toggle() {
    if (!board || saving) return;
    setSaving(true);
    try {
      const response = await fetch('/api/study/ranking', {
        method: 'PUT', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ joined: !board.joined }), signal: AbortSignal.timeout(8000),
      });
      if (!response.ok) throw new Error();
      setBoard(await response.json());
    } catch {
      setError(true);
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="dashboard-card weekly-ranking">
      <h2>Ranking semanal</h2>
      <p>De segunda a domingo, pelo horário de Brasília. Os pontos são proporcionais aos acertos confirmados no dia da conclusão.</p>
      {error && <output>Não foi possível sincronizar o ranking. <button onClick={() => refresh(AbortSignal.timeout(8000))}>Tentar novamente</button></output>}
      {!board && !error && <output>Carregando classificação…</output>}
      {board && <>
        <strong>Seus pontos nesta semana · {board.points}</strong>
        {board.rows.length ? <ol>{board.rows.map(row =>
          <li key={row.alias}><span>{row.place}º</span><span>{row.own ? 'Você' : row.alias}</span><b>{row.points} pts</b></li>
        )}</ol> : <p>Ainda não há participantes com pontos nesta semana.</p>}
        <p>{board.joined ? 'Você participa com um pseudônimo que muda a cada semana.' : 'Ao participar, seus pontos aparecem com um pseudônimo semanal.'} Empates seguem a ordem dos pseudônimos.</p>
        <button className="button-secondary" disabled={saving} onClick={toggle}>{board.joined ? 'Sair do ranking' : 'Participar do ranking'}</button>
      </>}
    </section>
  );
}
