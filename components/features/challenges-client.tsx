'use client';

import { useMemo, useState } from 'react';
import { WeeklyRanking } from './weekly-ranking';
import Link from 'next/link';
import { Atom, BookOpen, Brain, Calculator, CheckCircle2, Clock3, Flame, HeartPulse, Landmark, Microchip, Rocket, Star, TestTube2 } from 'lucide-react';
import { challenges } from '@/app/data/challenges';
import { challengeStatus } from '@/lib/progress';
import { useProgress } from '@/hooks/use-progress';

const icons = [TestTube2, Rocket, Microchip, HeartPulse, Landmark, Brain];
const categories = ['Todos', ...new Set(challenges.map(challenge => challenge.category)), 'Concluídos'];

export function ChallengesClient() {
  const { progress, day, ready } = useProgress();
  const [category, setCategory] = useState('Todos');
  const visible = useMemo(() => challenges.filter((challenge) => category === 'Todos' || category === 'Concluídos' ? category !== 'Concluídos' || progress.completed.includes(challenge.id) : challenge.category === category), [category, progress.completed]);
  if (!day) return <output>Carregando desafios…</output>;
  const daily = day.daily;
  const status = challengeStatus(progress, daily, day);
  const completedCount = progress.completed.length;
  const totalChallenges = challenges.length;
  const percentage = Math.min(100, Math.round((completedCount / totalChallenges) * 100));

  return (
    <div className="challenge-layout">
      <section className="challenge-main">
        <div className="challenge-heading"><div><h1>Desafios</h1><p>Teste seus conhecimentos e acompanhe sua evolução</p></div><div className="stat-pills"><span><Flame size={16} /> {progress.streak} {progress.streak === 1 ? 'dia' : 'dias'}</span><span><Star size={16} /> {progress.xp.toLocaleString('pt-BR')} XP</span></div></div>
        <article className="daily-challenge">
          <div>
            <span className="deadline"><Clock3 size={15} /> {day.remaining} restantes · Brasília</span>
            <p>Desafio do dia</p><h2>{daily.title}</h2><span>{status.details}</span>
            <div className="challenge-progress-label"><strong>{status.count} de {daily.questions.length} concluídas · {status.percent}%</strong></div>
            <div className="thin-progress"><span style={{ width: `${status.percent}%` }} /></div>
            <Link className="button-primary compact" href={status.href}>{status.action}</Link>
          </div>
          <Atom className="atom-icon" strokeWidth={1} aria-hidden="true" />
        </article>

        <section className="challenge-list" aria-labelledby="all-challenges">
          <h2 id="all-challenges">Todos os desafios</h2>
          <fieldset className="category-tabs"><legend className="sr-only">Categorias</legend>{categories.map((item) => <button type="button" key={item} aria-pressed={category === item} className={category === item ? 'active' : ''} onClick={() => setCategory(item)}>{item}</button>)}</fieldset>
          {visible.length ? <div className="challenge-grid">{visible.map((challenge, index) => {
            const Icon = challenge.category === 'Matemática' ? Calculator : challenge.category === 'Língua Portuguesa' ? BookOpen : icons[index % icons.length]; const card = challengeStatus(progress, challenge, day);
            return <article className="challenge-card" key={challenge.id}><div className="challenge-card-head"><span className="icon-box"><Icon size={22} /></span><div><small>{challenge.category}</small><h3>{challenge.title}</h3></div></div><div className="challenge-meta"><span className={`difficulty ${challenge.difficulty.toLowerCase()}`}>{challenge.difficulty}</span><span><Clock3 size={14} /> {challenge.minutes} min</span><span><Star size={14} /> {card.reward}</span></div><div className="thin-progress"><span style={{ width: card.percent + '%' }} /></div><Link className={card.done ? 'challenge-button done' : 'challenge-button'} href={card.href}>{card.done && <CheckCircle2 size={16} />}{card.action}</Link></article>;
          })}</div> : <div className="empty-state small"><CheckCircle2 size={30} /><h3>Nenhum desafio concluído ainda</h3><p>Escolha uma categoria e comece a acumular XP.</p></div>}
        </section>
      </section>

      <aside className="challenge-sidebar">
        <section className="dashboard-card"><h2>Seu progresso</h2><div className="progress-summary"><div className="progress-ring" style={{ '--progress': `${percentage * 3.6}deg` } as React.CSSProperties}><strong>{percentage}%</strong></div><div><strong>{totalChallenges}</strong><span>desafios</span><strong>{completedCount}</strong><span>concluídos</span></div></div><hr /><span>Atividade da semana</span><div className="weekly-chart">{progress.activity.map((value, index) => <div key={index}><i title={value + " conclusões"} style={{ minHeight: 0, height: `${value * 100 / Math.max(1, ...progress.activity)}%` }} /><small>{['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'][index]}</small></div>)}</div></section>
        {ready && <WeeklyRanking week={day.monday} />}
      </aside>
    </div>
  );
}
