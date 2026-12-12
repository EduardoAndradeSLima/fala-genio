'use client';
import Link from 'next/link';
import { useState, useRef, useEffect, useEffectEvent, useSyncExternalStore } from 'react';
import { ArrowLeft, ArrowRight, ArrowUp, BookOpen, RotateCcw, Target } from 'lucide-react';
import Markdown from 'react-markdown';
import breaks from 'remark-breaks';
import math from 'remark-math';
import katex from 'rehype-katex';
import 'katex/dist/katex.min.css';
import type { Tutor, Message, Mode } from '@/data/scientists';
import { historyStorage } from '@/lib/study-history';
import type { History } from '@/lib/study-state';
import { Avatar } from './avatar';
import { scientists } from '@/app/data/scientists';

const subscribe = () => () => {};
export function Chat({ tutor }: { tutor: Tutor }) {
  const mounted = useSyncExternalStore(subscribe, () => true, () => false);
  return mounted ? <Conversation tutor={tutor}/> : <p className="p-5">Carregando conversa…</p>;
}

function Conversation({ tutor }: { tutor: Tutor }) {
  const storage = historyStorage(tutor.slug);
  const history = useSyncExternalStore(storage.subscribe, storage.getSnapshot, storage.getServerSnapshot);
  const ready = useSyncExternalStore(storage.subscribe, storage.isReady, () => false);
  const [draft, setDraft] = useState('');
  const [partial, setPartial] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [saved, setSaved] = useState(true);
  const biography = scientists.find(s => s.id === tutor.slug);
  const active = useRef<AbortController | null>(null);
  const bottom = useRef<HTMLDivElement>(null);
  const { mode } = history;
  const messages = history[mode];
  const latest = messages.findLast(message => message.role === 'assistant')?.content ?? '';
  const finished = mode === 'quiz' && messages.at(-1)?.role === 'assistant' && /placar final/i.test(latest);
  const step = Number(latest.match(/pergunta\s+([123])\s*\/\s*3/i)?.[1] ?? 1);
  const pending = messages.at(-1)?.role === 'user';
  useEffect(() => () => active.current?.abort(), []);
  function persist(next: History) {
    setSaved(storage.save(next));
  }
  useEffect(() => {
    bottom.current?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'end' });
  }, [partial, messages]);

  async function submit(nextMode: Mode, input?: string) {
    if (active.current) return;
    const previous = history[nextMode];
    const list = nextMode === 'quiz' && input && previous.at(-1)?.role === 'assistant' && /placar final/i.test(previous.at(-1)?.content ?? '') ? [] : previous;
    const next: Message[] = input ? [...list, { role: 'user', content: input.trim() }] : list;
    if (!next.at(-1)?.content || next.at(-1)?.role !== 'user') return;
    const controller = new AbortController();
    active.current = controller;
    const started = { ...history, mode: nextMode, [nextMode]: next };
    persist(started);
    setDraft(''); setError(''); setPartial(''); setBusy(true);
    try {
      const response = await fetch('/api/chat', { method: 'POST', signal: controller.signal,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tutorSlug: tutor.slug, mode: nextMode, messages: next.slice(-15) })
      });
      if (!response.ok) throw new Error((await response.json()).error);
      if (!response.body) throw new Error('Resposta vazia. Tente novamente.');
      const reader = response.body.pipeThrough(new TextDecoderStream()).getReader();
      let content = '';
      while (true) {
        const {value, done} = await reader.read();
        if (done) break;
        content += value;
        setPartial(content);
      }
      if (!content.trim()) throw new Error('Resposta vazia. Tente novamente.');
      persist({ ...started, [nextMode]: [...next, { role: 'assistant', content }] });
    } catch (e) {
      if (!controller.signal.aborted) setError(e instanceof Error && !(e instanceof TypeError) ? e.message : 'A conexão foi interrompida.');
    } finally {
      active.current = null;
      setBusy(false); setPartial('');
    }
  }

  const startFromCatalog = useEffectEvent(() => {
    const url = new URL(window.location.href);
    const start = url.searchParams.get('inicio');
    if (start !== '0' && start !== '1' && start !== '2') return;
    url.searchParams.delete('inicio');
    window.history.replaceState(window.history.state, '', url);
    const target = start === '2' ? 'quiz' : 'explain';
    const last = history[target].at(-1);
    if (last?.role === 'user' || (target === 'quiz' && last && !/placar final/i.test(last.content))) {
      persist({...history, mode:target});
    } else void submit(target, tutor.quickPrompts[Number(start)]);
  });
  useEffect(() => {
    if (!ready) return;
    const frame = requestAnimationFrame(() => startFromCatalog());
    return () => cancelAnimationFrame(frame);
  }, [ready]);

  function changeMode(value: Mode) {
    setError(''); setDraft('');
    if (value === 'quiz' && !history.quiz.length) void submit(value, tutor.quickPrompts[2]);
    else persist({ ...history, mode: value });
  }
  function reset() {
    if (!window.confirm('Reiniciar o modo ' + (mode === 'quiz' ? 'Quiz' : 'Explicar') + ' neste chat?')) return;
    persist({ ...history, [mode]: [] }); setError(''); setDraft('');
  }
  if (!ready) return <output>Carregando conversa…</output>;
  const canSend = !finished && !busy && !pending && !!draft.trim();
  return <div className="study-chat mx-auto flex h-[100dvh] max-w-3xl flex-col">
    <header className="study-bar"><Link href="/?modo=conversar" aria-label="Voltar às matérias"><ArrowLeft/></Link>
      <span className={busy ? 'thinking' : ''}><Avatar tutor={tutor} small/></span>
      <div><strong>{tutor.name}</strong><small aria-live="polite">{busy ? 'Pensando...' : tutor.subject}</small></div>
      <button disabled={busy} onClick={reset} aria-label="Reiniciar conversa"><RotateCcw size={18}/></button>
    </header>
    <div className="chat-toolbar"><div className="study-modes">{(['explain','quiz'] as const).map(value =>
      <button key={value} disabled={busy} aria-pressed={mode === value} onClick={() => changeMode(value)}>{value === 'quiz' ? <Target size={15}/> : <BookOpen size={15}/>} {value === 'quiz' ? 'Quiz' : 'Explicar'}</button>)}</div>
      {biography && <Link href={'/explorar?cientista=' + tutor.slug}>História e fontes</Link>}</div>
    {mode === 'quiz' && <progress className="round-progress" aria-label="Perguntas respondidas" max={3} value={finished ? 3 : step - 1}/>}
    <section className="study-log" aria-label="Conversa">
      {tutor.source && <details className="chat-context"><summary>Sobre {tutor.name}</summary><p>{tutor.source.biography}</p><a href={tutor.source.url}>Academia Brasileira de Letras</a><a href="https://commons.wikimedia.org/wiki/File:Machado_de_Assis_aos_57_anos.jpg">Retrato de autor desconhecido · Biblioteca Nacional</a></details>}
      {biography && <details className="chat-context"><summary>Conheça a história por trás da conversa</summary><p>{biography.short}</p>
        <p>Esta é uma simulação educativa. Consulte os registros históricos abaixo.</p>
        {biography.sources.map(source => <a key={source.url} href={source.url} target="_blank" rel="noreferrer">{source.label}</a>)}
        <Link href={'/explorar?cientista=' + tutor.slug}>Biografia e linha do tempo</Link>
      </details>}
      {!messages.length && <div className="study-welcome"><Avatar tutor={tutor}/><h2>Vamos estudar {tutor.subject.toLowerCase()}?</h2><p>Escolha uma pergunta ou escreva a sua.</p>
        {tutor.quickPrompts.map((p,i) => <button key={p} onClick={() => submit(i === 2 ? 'quiz' : 'explain', p)}><span className="prompt-icon">{i === 2 ? <Target size={19}/> : <BookOpen size={19}/>}</span><span>{p}</span><ArrowRight size={16}/></button>)}</div>}
      {messages.map((m,i) => <article key={i} className={'study-message ' + m.role}>{m.role === 'assistant' && <Avatar tutor={tutor} small/>}<small>{m.role === 'user' ? 'Você' : tutor.name}</small>
        {m.role === 'user' ? <p>{m.content}</p> : <Answer text={m.content}/>}</article>)}
      {partial && <article className="study-message assistant"><Avatar tutor={tutor} small/><small>{tutor.name}</small><Answer text={partial}/></article>}
      {pending && !busy && <output className="study-error">{error || 'Esta mensagem aguarda uma resposta.'} <button onClick={() => submit(mode)}>Tentar novamente</button></output>}
      <div ref={bottom}/>
    </section>
    <footer className="study-compose">
      {finished ? <button className="round-action" onClick={() => submit('quiz', tutor.quickPrompts[2])}>Novo quiz</button> : <>
      {mode === 'quiz' && !busy && !pending && messages.length > 0 && <div className="round-options">{['A','B','C','D'].map(letter => <button key={letter} onClick={() => submit('quiz',letter)}>{letter}</button>)}</div>}
      <form onSubmit={e => { e.preventDefault(); if (canSend) void submit(mode,draft); }}>
        <textarea rows={2} aria-label="Sua mensagem" placeholder="Escreva sua pergunta…" value={draft} maxLength={500}
          onChange={e => setDraft(e.target.value)} onKeyDown={e => {
            if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); if (canSend) void submit(mode,draft); }
          }}/>
        {draft.length >= 400 && <small>{draft.length}/500</small>}
        <button type="submit" disabled={!canSend} aria-label="Enviar mensagem"><ArrowUp size={20}/></button>
      </form></>}
      <small>{saved ? `${biography || tutor.source ? 'Simulação' : 'Tutoria'} com IA · Suas mensagens são enviadas à Groq.` : 'Seu navegador não conseguiu salvar esta conversa.'}</small>
    </footer>
  </div>;
}

function Answer({text}: {text: string}) {
  return <Markdown remarkPlugins={[breaks,math]} rehypePlugins={[katex]} components={{img: () => null}}>{text}</Markdown>;
}
