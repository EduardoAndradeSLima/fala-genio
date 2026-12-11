'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { Atom, BookOpen, Brain, Calculator, CheckCircle2, Clock3, Flame, HeartPulse, Landmark, Microchip, Rocket, Star, TestTube2 } from 'lucide-react';
import { challenges } from '@/app/data/challenges';
import { useProgress } from '@/hooks/use-progress';

const icons = [TestTube2, Rocket, Microchip, HeartPulse, Landmark, Brain];
const categories = ['Todos', ...new Set(challenges.map(challenge => challenge.category)), 'Concluídos'];

export function ChallengesClient() {
  const { progress } = useProgress();
  const [category, setCategory] = useState('Todos');
  const visible = useMemo(() => challenges.slice(1).filter((challenge) => category === 'Todos' || category === 'Concluídos' ? category !== 'Concluídos' || progress.completed.includes(challenge.id) : challenge.category === category), [category, progress.completed]);
  const daily = challenges[0];
  const completedCount = progress.completed.length;
  const totalChallenges = challenges.length;
  const percentage = Math.min(100, Math.round((completedCount / totalChallenges) * 100));

  return (
    <div className="challenge-layout">
      <section className="challenge-main">
        <div className="challenge-heading"><div><h1>Desafios</h1><p>Teste seus conhecimentos e avance no ranking</p></div><div className="stat-pills"><span><Flame size={16} /> {progress.streak} dias</span><span><Star size={16} /> {progress.xp.toLocaleString('pt-BR')} XP</span></div></div>
        <article className="daily-challenge">
          <div>
            <span className="deadline"><Clock3 size={15} /> 12h 34min restantes</span>
            <p>Desafio do dia</p><h2>{daily.title}</h2><span>{daily.questions.length} perguntas&nbsp; · &nbsp;{daily.minutes} minutos&nbsp; · &nbsp;+{daily.xp} XP</span>
            <div className="challenge-progress-label"><strong>{progress.started[daily.id]?.current ?? 0} de {daily.questions.length} concluídas</strong></div>
            <div className="thin-progress"><span style={{ width: `${((progress.started[daily.id]?.current ?? 0) / daily.questions.length) * 100}%` }} /></div>
            <Link className="button-primary compact" href={`/quiz?desafio=${daily.id}`}>{progress.started[daily.id] ? 'Continuar desafio' : 'Começar desafio'}</Link>
          </div>
          <Atom className="atom-icon" strokeWidth={1} aria-hidden="true" />
        </article>

        <section className="challenge-list" aria-labelledby="all-challenges">
          <h2 id="all-challenges">Todos os desafios</h2>
          <fieldset className="category-tabs"><legend className="sr-only">Categorias</legend>{categories.map((item) => <button type="button" key={item} aria-pressed={category === item} className={category === item ? 'active' : ''} onClick={() => setCategory(item)}>{item}</button>)}</fieldset>
          {visible.length ? <div className="challenge-grid">{visible.map((challenge, index) => {
            const Icon = challenge.category === 'Matemática' ? Calculator : challenge.category === 'Língua Portuguesa' ? BookOpen : icons[index % icons.length]; const done = progress.completed.includes(challenge.id); const started = progress.started[challenge.id];
            return <article className="challenge-card" key={challenge.id}><div className="challenge-card-head"><span className="icon-box"><Icon size={22} /></span><div><small>{challenge.category}</small><h3>{challenge.title}</h3></div></div><div className="challenge-meta"><span className={`difficulty ${challenge.difficulty.toLowerCase()}`}>{challenge.difficulty}</span><span><Clock3 size={14} /> {challenge.minutes} min</span><span><Star size={14} /> +{challenge.xp} XP</span></div>{started && !done && <div className="thin-progress"><span style={{ width: `${(started.current / challenge.questions.length) * 100}%` }} /></div>}<Link className={`challenge-button ${done ? 'done' : ''}`} href={done ? `/quiz?desafio=${challenge.id}&refazer=1` : `/quiz?desafio=${challenge.id}`}>{done ? <><CheckCircle2 size={16} /> Concluído</> : started ? 'Continuar' : 'Começar'}</Link></article>;
          })}</div> : <div className="empty-state small"><CheckCircle2 size={30} /><h3>Nenhum desafio concluído ainda</h3><p>Escolha uma categoria e comece a acumular XP.</p></div>}
        </section>
      </section>

      <aside className="challenge-sidebar">
        <section className="dashboard-card"><h2>Seu progresso</h2><div className="progress-summary"><div className="progress-ring" style={{ '--progress': `${percentage * 3.6}deg` } as React.CSSProperties}><strong>{percentage}%</strong></div><div><strong>{totalChallenges}</strong><span>desafios</span><strong>{completedCount}</strong><span>concluídos</span></div></div><hr /><span>Atividade da semana</span><div className="weekly-chart">{progress.activity.map((value, index) => <div key={index}><i style={{ height: `${Math.max(18, value * 10)}%` }} /><small>{['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'][index]}</small></div>)}</div></section>
        <section className="dashboard-card"><h2>Ranking semanal</h2><ol className="ranking"><li><span>1</span><i>AL</i><strong>Ana Lima</strong><b>3.210 XP</b></li><li><span>2</span><i>RC</i><strong>Rafael Costa</strong><b>2.940 XP</b></li><li className={progress.xp >= 2730 ? 'user-rank' : ''}><span>3</span><i>CD</i><strong>Você</strong><b>{progress.xp.toLocaleString('pt-BR')} XP</b></li></ol><button className="text-action" onClick={() => document.getElementById('all-challenges')?.scrollIntoView({ behavior: 'smooth' })}>Ver desafios disponíveis →</button></section>
      </aside>
    </div>
  );
}
