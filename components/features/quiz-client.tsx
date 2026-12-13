'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Check, PartyPopper, X } from 'lucide-react';
import { getChallenge } from '@/app/data/challenges';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useProgress } from '@/hooks/use-progress';
import { awardChallenge } from '@/lib/progress';

export function QuizClient() {
  const params = useSearchParams();
  const challenge = getChallenge(params.get('desafio'));
  const retake = params.get('refazer') === '1';
  const { progress, update, ready } = useProgress();
  const initialized = useRef('');
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [confirmed, setConfirmed] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [result, setResult] = useState<{ score: number; earned: number } | null>(null);

  useEffect(() => {
    if (!ready || initialized.current === challenge.id) return;
    initialized.current = challenge.id;
    const run = retake ? undefined : progress.started[challenge.id];
    const nextCurrent = run?.current ?? 0;
    setCurrent(nextCurrent);
    setCorrectCount(run?.correctCount ?? 0);
    const storedAnswer = run?.answers[nextCurrent];
    setSelected(storedAnswer ?? null);
    setConfirmed(storedAnswer !== undefined);
  }, [challenge.id, progress.started, ready, retake]);

  if (!ready) return <output>Carregando progresso…</output>;
  const question = challenge.questions[current];
  const answers = progress.started[challenge.id]?.answers ?? [];
  const percentage = ((current + 1) / challenge.questions.length) * 100;

  function confirmAnswer() {
    if (selected === null || confirmed) return;
    const isCorrect = selected === question.correct;
    const nextCorrect = correctCount + (isCorrect ? 1 : 0);
    const nextAnswers = [...answers];
    nextAnswers[current] = selected;
    setCorrectCount(nextCorrect);
    setConfirmed(true);
    update((state) => ({ ...state, started: { ...state.started, [challenge.id]: { current, answers: nextAnswers, correctCount: nextCorrect } } }));
  }

  function continueQuiz() {
    if (!confirmed) { confirmAnswer(); return; }
    if (current === challenge.questions.length - 1) {
      const earned = progress.completed.includes(challenge.id) ? 0 : challenge.xp;
      update((state) => awardChallenge(state, challenge.id, challenge.xp));
      setResult({ score: correctCount, earned });
      return;
    }
    const nextCurrent = current + 1;
    const nextAnswer = answers[nextCurrent];
    setCurrent(nextCurrent);
    setSelected(nextAnswer ?? null);
    setConfirmed(nextAnswer !== undefined);
    update((state) => ({ ...state, started: { ...state.started, [challenge.id]: { current: nextCurrent, answers: state.started[challenge.id]?.answers ?? answers, correctCount } } }));
  }

  function previousQuestion() {
    if (current === 0) return;
    const previous = current - 1;
    setCurrent(previous);
    setSelected(answers[previous] ?? null);
    setConfirmed(answers[previous] !== undefined);
  }

  function restart() {
    update((state) => ({ ...state, started: { ...state.started, [challenge.id]: { current: 0, answers: [], correctCount: 0 } } }));
    setCurrent(0); setSelected(null); setConfirmed(false); setCorrectCount(0); setResult(null);
  }

  function share(network: string) {
    const text = `Completei ${challenge.title} no Fala, Gênio com ${correctCount}/${challenge.questions.length} acertos!`;
    const url = window.location.origin;
    if (network === 'native' && navigator.share) { void navigator.share({ title: 'Fala, Gênio', text, url }); return; }
    const targets: Record<string, string> = {
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
    };
    if (targets[network]) window.open(targets[network], '_blank', 'noopener,noreferrer');
    else void navigator.clipboard.writeText(`${text} ${url}`);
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
            return <label className={state} key={option}><input type="radio" name="answer" checked={selected === index} onChange={() => setSelected(index)} /><span>{option}</span>{confirmed && index === question.correct && <Check size={20} />}{confirmed && index === selected && index !== question.correct && <X size={20} />}</label>;
          })}</fieldset>
          {confirmed && <output className={`answer-feedback ${selected === question.correct ? 'success' : 'error'}`}><strong>{selected === question.correct ? 'Resposta correta!' : 'Ainda não foi dessa vez.'}</strong><p>{question.explanation}</p></output>}
          <div className="quiz-actions"><button onClick={previousQuestion} disabled={current === 0}>Anterior</button><button className="button-primary" onClick={continueQuiz} disabled={selected === null}>{!confirmed ? 'Confirmar' : current === challenge.questions.length - 1 ? 'Ver resultado' : 'Continuar'}</button></div>
        </div>
        <ol className="question-index" aria-label="Progresso das perguntas">{challenge.questions.map((_, index) => <li className={index === current ? 'current' : answers[index] !== undefined ? 'answered' : ''} key={index}><button onClick={() => { if (index <= answers.length) { setCurrent(index); setSelected(answers[index] ?? null); setConfirmed(answers[index] !== undefined); } }}>Pergunta {index + 1}</button></li>)}</ol>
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
