'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Check, PartyPopper, X } from 'lucide-react';
import { getChallenge } from '@/app/data/challenges';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useProgress } from '@/hooks/use-progress';
import { awardChallenge, type ChallengeRun } from '@/lib/progress';

export function QuizClient() {
  const params = useSearchParams();
  const challenge = getChallenge(params.get('desafio'));
  const { progress, update, ready, day } = useProgress();
  const [result, setResult] = useState<{ score: number; earned: number } | null>(null);
  if (!ready) return <output>Carregando progresso…</output>;
  const id = challenge.id;
  const run = progress.started[id];
  const receipt = progress.submissions?.[id];
  const answers = run?.answers ?? [];
  const current = Math.min(run?.current ?? 0, answers.length, challenge.questions.length - 1);
  const confirmed = answers[current] !== undefined;
  const selected = answers[current] ?? run?.selection ?? null;
  const question = challenge.questions[current];
  const correctCount = answers.filter((answer, i) => challenge.questions[i]?.correct === answer).length;
  const percentage = ((current + 1) / challenge.questions.length) * 100;

  function saveRun(next: ChallengeRun) {
    update(state => ({ ...state, started: { ...state.started, [id]: next } }));
  }

  function move(index: number) {
    if (index < 0 || index > answers.length || index >= challenge.questions.length) return;
    saveRun({ current: index, answers, correctCount, selection: run?.selection });
  }

  function continueQuiz() {
    if (selected === null) return;
    if (!confirmed) {
      saveRun({ current, answers: [...answers, selected], correctCount: correctCount + Number(selected === question.correct) });
      return;
    }
    if (current < challenge.questions.length - 1) {
      move(current + 1);
      return;
    }
    let earned = 0;
    update(state => {
      const next = awardChallenge(state, id, challenge.xp);
      earned = next.xp - state.xp;
      return next;
    });
    setResult({ score: correctCount, earned });
  }

  function restart() {
    saveRun({ current: 0, answers: [], correctCount: 0 });
    setResult(null);
  }

  function share(network: string) {
    const text = `Completei ${challenge.title} no Fala, Gênio com ${result?.score ?? correctCount}/${challenge.questions.length} acertos!`;
    const url = window.location.origin;
    if (network === 'native' && navigator.share) { void navigator.share({ title: 'Fala, Gênio', text, url }); return; }
    const targets: Record<string, string> = {
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
    };
    if (targets[network]) window.open(targets[network], '_blank', 'noopener,noreferrer');
    else void navigator.clipboard.writeText(`${text} ${url}`);
  }

  if (!run && !result && receipt && progress.completed.includes(id) &&
      (id !== day?.daily.id || receipt.date === day.date)) {
    const score = receipt.answers.filter((answer, i) => challenge.questions[i]?.correct === answer).length;
    return (
      <section className="quiz-main">
        <h1>{challenge.title}</h1>
        <p>Concluído · {score} de {challenge.questions.length} acertos</p>
        <button className="button-primary" onClick={restart}>Refazer sem XP</button>
        <Link className="button-secondary" href="/desafios">Voltar aos desafios</Link>
      </section>
    );
  }

  return (
    <>
      <section className="quiz-layout">
        <div className="quiz-main">
          <h1>{challenge.title}</h1>
          <p><strong>Pergunta {current + 1}/{challenge.questions.length}:</strong> {question.prompt}</p>
          <div className="quiz-progress"><span style={{ width: `${percentage}%` }} /><b>{Math.round(percentage)}%</b></div>
          <fieldset key={current} className="answer-list" disabled={confirmed}><legend className="sr-only">Alternativas</legend>{question.options.map((option, index) => {
            const state = confirmed ? index === question.correct ? 'correct' : index === selected ? 'wrong' : '' : index === selected ? 'selected' : '';
            return <label className={state} key={option}><input type="radio" name="answer" checked={selected === index} onChange={() => saveRun({ current, answers, correctCount, selection: index })} /><span>{option}</span>{confirmed && index === question.correct && <Check size={20} />}{confirmed && index === selected && index !== question.correct && <X size={20} />}</label>;
          })}</fieldset>
          {confirmed && <output className={`answer-feedback ${selected === question.correct ? 'success' : 'error'}`}><strong>{selected === question.correct ? 'Resposta correta!' : 'Ainda não foi dessa vez.'}</strong><p>{question.explanation}</p></output>}
          <div className="quiz-actions"><button onClick={() => move(current - 1)} disabled={current === 0}>Anterior</button><button className="button-primary" onClick={continueQuiz} disabled={selected === null}>{!confirmed ? 'Confirmar' : current === challenge.questions.length - 1 ? 'Ver resultado' : 'Continuar'}</button></div>
        </div>
        <ol className="question-index" aria-label="Progresso das perguntas">{challenge.questions.map((_, index) => <li className={index === current ? 'current' : answers[index] !== undefined ? 'answered' : ''} key={index}><button disabled={index > answers.length} onClick={() => move(index)}>Pergunta {index + 1}</button></li>)}</ol>
      </section>

      <Dialog open={result !== null} onOpenChange={(open) => !open && setResult(null)}>
        <DialogContent className="result-dialog" showCloseButton={false}>
          <DialogHeader><DialogTitle className="result-title">Parabéns!</DialogTitle><DialogDescription className="sr-only">Resultado do desafio</DialogDescription></DialogHeader>
          <PartyPopper className="party-icon" size={116} aria-hidden="true" />
          <strong>Você acertou {result?.score}/{challenge.questions.length} questões</strong>
          <span>+{result?.earned ?? 0} XP recebido</span>
          <p>Compartilhe com seus amigos!</p>
          <div className="share-row"><button onClick={() => share('facebook')}>Facebook</button><button onClick={() => share('copy')}>Copiar link</button><button onClick={() => share('linkedin')}>LinkedIn</button></div>
          <div className="result-actions"><button onClick={restart}>Tentar novamente</button><Link href="/desafios">Voltar aos desafios</Link></div>
        </DialogContent>
      </Dialog>
    </>
  );
}
