'use client';
import Link from 'next/link';

import { useCallback, useEffect, useRef, useState, type ReactNode, type SyntheticEvent } from 'react';
import { Bookmark, ChevronDown, ChevronUp, Heart, MessageCircle, Pause, Play, Share2 } from 'lucide-react';
import { useProgress } from '@/hooks/use-progress';
import { toggleValue } from '@/lib/progress';
import { useProfile } from '@/hooks/use-profile';
import { shortVideos as videos } from '@/app/data/videos';
import { tutors } from '@/data/scientists';

export function VideosClient() {
  const [index, setIndex] = useState(0);
  const [category, setCategory] = useState('Para você');
  const [playing, setPlaying] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(18);
  const [commentsOpen, setCommentsOpen] = useState(false);
  const [comment, setComment] = useState('');
  const videoRef = useRef<HTMLVideoElement>(null);
  const { progress, update } = useProgress();
  const { profile: localProfile } = useProfile();
  const video = videos[index];

  const resetMedia = useCallback(() => { setLoading(true); setError(false); setPlaying(false); setTime(0); }, []);
  const next = useCallback(() => { resetMedia(); setIndex((current) => (current + 1) % videos.length); }, [resetMedia]);
  const previous = useCallback(() => { resetMedia(); setIndex((current) => (current - 1 + videos.length) % videos.length); }, [resetMedia]);
  const togglePlay = useCallback(() => {
    const element = videoRef.current;
    if (!element || error) return;
    if (element.paused) void element.play(); else element.pause();
  }, [error]);

  useEffect(() => {
    const element = videoRef.current;
    if (!element) return;
    const ready = () => setLoading(false);
    element.addEventListener('loadedmetadata', ready);
    element.addEventListener('canplay', ready);
    if (element.readyState >= HTMLMediaElement.HAVE_METADATA) ready();
    return () => {
      element.removeEventListener('loadedmetadata', ready);
      element.removeEventListener('canplay', ready);
    };
  }, [video.src]);

  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      if (event.key === 'ArrowDown') { event.preventDefault(); next(); }
      if (event.key === 'ArrowUp') { event.preventDefault(); previous(); }
      if (event.key === ' ' && !(event.target instanceof HTMLInputElement)) { event.preventDefault(); togglePlay(); }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [next, previous, togglePlay]);
  function toggleLike() { update((state) => ({ ...state, likedVideos: toggleValue(state.likedVideos, video.id) })); }
  function toggleSave() { update((state) => ({ ...state, savedVideos: toggleValue(state.savedVideos, video.id) })); }
  function addComment(event: SyntheticEvent<HTMLFormElement>) { event.preventDefault(); const value = comment.trim(); if (!value) return; update((state) => ({ ...state, comments: { ...state.comments, [video.id]: [...(state.comments[video.id] ?? []), value] } })); setComment(''); }
  async function share() { const data = { title: video.name, text: `${video.description} ${video.hashtags}`, url: window.location.href }; if (navigator.share) await navigator.share(data); else await navigator.clipboard.writeText(`${data.text} ${data.url}`); }

  return (
    <section className="videos-layout">
      <aside className="video-categories"><h1>Vídeos curtos</h1><p>Coleção: mulheres na ciência</p><fieldset><legend className="sr-only">Categorias</legend>{['Para você', 'Ciência', 'História', 'Tecnologia'].map((item) => <button type="button" className={category === item ? 'active' : ''} key={item} onClick={() => { setCategory(item); const match = videos.findIndex((entry) => item === 'Para você' || entry.category === item); if (match >= 0) { resetMedia(); setIndex(match); } }}>{item}</button>)}</fieldset>
        {tutors.some(t => t.slug === video.scientistId) && <Link className="profile-chat-entry" href={'/chat/' + video.scientistId}>Tire suas dúvidas com {video.name}</Link>}
      </aside>

      <div className="short-player-wrap">
        <div className={`short-player player-${video.tone}`}>
          {loading && !error && <div className="media-state">Carregando vídeo…</div>}
          {error && <div className="media-state error"><strong>Não foi possível carregar a mídia.</strong><button onClick={() => { setError(false); setLoading(true); videoRef.current?.load(); }}>Tentar novamente</button></div>}
          <video key={`${video.id}-${localProfile.captions}`} ref={videoRef} src={video.src} poster={video.poster} preload="metadata" playsInline onCanPlay={() => setLoading(false)} onLoadedData={() => setLoading(false)} onError={() => { setError(true); setLoading(false); }} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onTimeUpdate={(event) => setTime(event.currentTarget.currentTime)} onLoadedMetadata={(event) => { setDuration(event.currentTarget.duration || 18); setLoading(false); }} onEnded={next} aria-label={`Minidocumentário sobre ${video.name}`}><track kind="captions" src={video.captions} srcLang="pt-BR" label="Português" default={localProfile.captions} /></video>
          {!loading && !error && <button className="play-layer" onClick={togglePlay} aria-label={playing ? 'Pausar vídeo' : 'Reproduzir vídeo'}>{playing ? <Pause size={34} /> : <Play size={34} />}</button>}
          <div className="video-caption"><span className="media-label">Minidocumentário original</span><h2>{video.name}</h2><p>{video.description}</p><span>{video.hashtags}</span><small>♫ {video.audio}</small><div className="video-progress"><button onClick={(event) => { const rect = event.currentTarget.getBoundingClientRect(); const nextTime = ((event.clientX - rect.left) / rect.width) * duration; if (videoRef.current) videoRef.current.currentTime = nextTime; }} aria-label="Avançar na linha do tempo"><i style={{ width: `${(time / duration) * 100}%` }} /></button><b>{format(time)} / {format(duration)}</b></div></div>
        </div>
        <div className="video-actions">
          <Action label="Curtir" active={progress.likedVideos.includes(video.id)} onClick={toggleLike} icon={<Heart />} count={video.baseLikes + (progress.likedVideos.includes(video.id) ? 1 : 0)} />
          <Action label="Comentários" onClick={() => setCommentsOpen((open) => !open)} icon={<MessageCircle />} count={(progress.comments[video.id] ?? []).length} />
          <Action label="Salvar" active={progress.savedVideos.includes(video.id)} onClick={toggleSave} icon={<Bookmark />} />
          <Action label="Compartilhar" onClick={() => void share()} icon={<Share2 />} />
        </div>
        <div className="video-nav"><button onClick={previous} aria-label="Vídeo anterior"><ChevronUp /></button><button onClick={next} aria-label="Próximo vídeo"><ChevronDown /></button></div>
        {commentsOpen && <aside className="comments-panel"><h2>Comentários</h2><form onSubmit={addComment}><label><span className="sr-only">Novo comentário</span><input value={comment} onChange={(event) => setComment(event.target.value)} placeholder="Escreva um comentário" /></label><button type="submit">Publicar</button></form>{(progress.comments[video.id] ?? []).length ? <ul>{progress.comments[video.id].map((item, itemIndex) => <li key={`${item}-${itemIndex}`}>{item}</li>)}</ul> : <p>Ainda não há comentários.</p>}</aside>}
      </div>
    </section>
  );
}

function Action({ label, icon, onClick, active = false, count }: { label: string; icon: ReactNode; onClick: () => void; active?: boolean; count?: number }) {
  return <button className={active ? 'active' : ''} onClick={onClick} aria-label={label} aria-pressed={active || undefined}>{icon}{count !== undefined && <span>{count.toLocaleString('pt-BR')}</span>}</button>;
}

function format(value: number) { const seconds = Math.max(0, Math.floor(value)); return `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`; }
