'use client';

import { useMemo, useRef, useState, type ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { CalendarDays, ChevronLeft, ChevronRight, MapPin, Play, Search, SlidersHorizontal } from 'lucide-react';
import { filterScientists, scientists, scientistAreas, scientistPeriods, scientistRegions, type Scientist } from '@/app/data/scientists';
import { shortVideos } from '@/app/data/videos';
import { tutors } from '@/data/scientists';
import { catalogTutors } from '@/data/study-topics';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const initialRecommended = ['marie-curie', 'chien-shiung-wu', 'ada-lovelace', 'katherine-johnson', 'rosalind-franklin']
  .map((id) => scientists.find((scientist) => scientist.id === id))
  .filter((scientist): scientist is Scientist => Boolean(scientist));
const initialDiscoveries = ['bertha-lutz', 'vera-rubin', 'jane-goodall', 'nise-da-silveira', 'johanna-dobereiner']
  .map((id) => scientists.find((scientist) => scientist.id === id))
  .filter((scientist): scientist is Scientist => Boolean(scientist));

export function ExploreClient() {
  const params = useSearchParams();
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [area, setArea] = useState('Todas');
  const [period, setPeriod] = useState('Todos');
  const [region, setRegion] = useState('Todas');
  const [order, setOrder] = useState('nome');
  const profile = scientists.find((scientist) => scientist.id === params.get('cientista'));

  const filtered = useMemo(() => filterScientists({ query, area, period, region, order }), [query, area, period, region, order]);
  const filtering = Boolean(query.trim() || area !== 'Todas' || period !== 'Todos' || region !== 'Todas' || order !== 'nome');
  const recommended = filtering ? filtered : initialRecommended;
  const discoveries = initialDiscoveries;

  const openProfile = (scientist: Scientist) => router.push(`/explorar?cientista=${scientist.id}`, { scroll: false });
  const resetFilters = () => { setQuery(''); setArea('Todas'); setPeriod('Todos'); setRegion('Todas'); setOrder('nome'); };

  return (
    <>
      <section className="explore-section" aria-labelledby="explore-title">
        <div className="explore-section-heading">
          <div><h1 id="explore-title">Explorar</h1><p>Escolha uma matéria e comece a estudar com IA.</p></div>
        </div>
        <div className="explore-subjects">
          {catalogTutors.map(tutor => (
            <Link key={tutor.slug} href={`/chat/${tutor.slug}`}>{tutor.subject}{tutor.avatar ? " · " + tutor.name : ""} <ChevronRight size={16}/></Link>
          ))}
        </div>
      </section>
      <section id="colecao-ciencia" className="explore-section explore-featured" aria-labelledby="recommended-title">
        <div className="explore-section-heading">
          <div>
            <h2 id="recommended-title">{filtering ? 'Resultados encontrados' : 'Coleção: mulheres na ciência'}</h2>
            {filtering ? <p>{filtered.length} {filtered.length === 1 ? 'cientista corresponde' : 'cientistas correspondem'} aos seus filtros</p> : <p>Perfis, fontes e descobertas na história da ciência.</p>}
          </div>
          <details className="explore-tools">
            <summary><SlidersHorizontal size={17} /> Buscar e filtrar</summary>
            <div className="explore-tools-panel">
              <label className="search-field"><Search size={18} /><span className="sr-only">Buscar por nome</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Buscar por nome" /></label>
              <div className="explore-filter-grid" aria-label="Filtros de cientistas">
                <Filter label="Área" value={area} onChange={setArea} values={['Todas', ...scientistAreas]} />
                <Filter label="Período" value={period} onChange={setPeriod} values={['Todos', ...scientistPeriods]} />
                <Filter label="País ou região" value={region} onChange={setRegion} values={['Todas', ...scientistRegions]} />
                <Filter label="Ordenar" value={order} onChange={setOrder} values={['nome', 'recente']} labels={{ nome: 'Nome A-Z', recente: 'Período recente' }} />
              </div>
              {filtering && <button className="clear-explore-filters" type="button" onClick={resetFilters}>Limpar filtros</button>}
            </div>
          </details>
        </div>

        {recommended.length ? <Rail label="Cientistas recomendadas"><>{recommended.map((scientist) => <InfluencerCard key={scientist.id} scientist={scientist} onOpen={openProfile} />)}</></Rail> : <section className="empty-state small"><Search size={28} /><h2>Nenhuma cientista encontrada</h2><p>Tente remover um filtro ou buscar outro nome.</p><button type="button" onClick={resetFilters}>Limpar filtros</button></section>}

        {!filtering && <Link className="explore-quiz-callout" href="/quiz?desafio=mulheres-ciencia">Desafie-se com o quiz sobre mulheres pioneiras na ciência <ChevronRight size={18} /></Link>}
      </section>

      <section className="explore-section explore-videos" aria-labelledby="long-videos-title">
        <div className="explore-section-heading"><div><h2 id="long-videos-title">Minidocumentários</h2><p>Assista a vídeos da coleção de ciência.</p></div></div>
        <Rail label="Vídeos recomendados" wide><>{shortVideos.slice(0, 3).map((video) => (
          <article className="explore-video-card" key={video.id}>
            <div className={`explore-video-visual video-tone-${video.tone}`}><Image src={video.poster} alt={`Retrato de ${video.name}`} fill sizes="(max-width: 560px) 86vw, 36vw" /><span><Play size={24} fill="currentColor" /></span></div>
            <div className="explore-video-title"><strong>{video.name}</strong><span>00:18</span></div>
            <div className="explore-video-tags"><span>{video.category}</span><span>Vídeo</span><span>Minidocumentário</span></div>
            <Link href="/videos">Assistir Agora</Link>
          </article>
        ))}</></Rail>
      </section>

      {!filtering && <section className="explore-section explore-discoveries" aria-labelledby="discoveries-title">
        <div className="explore-section-heading"><div><h2 id="discoveries-title">Mais nomes da coleção</h2><p>Conheça outras trajetórias da ciência.</p></div></div>
        <Rail label="Cientistas recém-adicionadas"><>{discoveries.map((scientist) => <InfluencerCard key={scientist.id} scientist={scientist} onOpen={openProfile} />)}</></Rail>
      </section>}

      <Dialog open={Boolean(profile)} onOpenChange={(open) => !open && router.replace('/explorar', { scroll: false })}>
        {profile && (
          <DialogContent className="profile-dialog">
            <DialogHeader>
              <span className={`portrait-block profile-portrait portrait-${profile.tone}`}><Image src={profile.image} alt={profile.alt} fill sizes="120px" priority /></span>
              <div><DialogTitle className="profile-title">{profile.name}</DialogTitle><DialogDescription className="profile-subtitle">{profile.life} · {profile.region} · {profile.area}</DialogDescription></div>
            </DialogHeader>
            <div className="profile-body">
              {tutors.some(t => t.slug === profile.id) && <Link className="profile-chat-entry" href={'/chat/' + profile.id}>Conversar com {profile.name} <ChevronRight size={18}/></Link>}
              <p className="profile-lead">{profile.biography}</p>
              <ProfileSection title="Principais contribuições" items={profile.contributions} />
              <ProfileSection title="Descobertas e trabalhos" items={profile.works} />
              <section><h3>Contexto histórico</h3><p>{profile.historicalContext}</p></section>
              <section><h3>Obstáculos enfrentados</h3><p>{profile.obstacles}</p></section>
              <section><h3>Impacto científico</h3><p>{profile.impact}</p></section>
              <section><h3>Legado</h3><p>{profile.legacy}</p></section>
              <section><h3>Linha do tempo</h3><ol className="timeline">{profile.timeline.map((item) => <li key={`${item.year}-${item.event}`}><strong>{item.year}</strong><span>{item.event}</span></li>)}</ol></section>
              <ProfileSection title="Curiosidades" items={profile.curiosities} />
              <section id="fontes"><h3>Fontes</h3>{profile.sources.map((source) => <a className="source-link" key={source.url} href={source.url} target="_blank" rel="noreferrer">{source.label}</a>)}</section>
              <small><a className="image-credit" href={profile.imageSource} target="_blank" rel="noreferrer">Imagem: {profile.imageCredit} · {profile.imageLicense}</a></small>
              <section><h3>Conteúdos relacionados</h3><div className="related-row">{profile.related.map((id) => { const related = scientists.find((scientist) => scientist.id === id); return related ? <button key={id} onClick={() => openProfile(related)}>{related.name}</button> : null; })}</div></section>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </>
  );
}

function InfluencerCard({ scientist, onOpen }: { scientist: Scientist; onOpen: (scientist: Scientist) => void }) {
  return (
    <button className="influencer-card" type="button" onClick={() => onOpen(scientist)} aria-label={`Abrir perfil de ${scientist.name}`}>
      <span className={`influencer-visual portrait-${scientist.tone}`}><Image src={scientist.image} alt={scientist.alt} fill sizes="(max-width: 560px) 78vw, 20vw" /></span>
      <strong>{scientist.name}</strong>
      <span className="influencer-tags"><span className={`tag-tone-${scientist.tone}`}>{scientist.tags[0]}</span><span>{scientist.tags[1] ?? scientist.area}</span></span>
      <span className="influencer-meta"><span><MapPin size={16} />{scientist.region}</span><span><CalendarDays size={16} />{scientist.life}</span></span>
    </button>
  );
}

function Rail({ label, children, wide = false }: { label: string; children: ReactNode; wide?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const move = (direction: -1 | 1) => ref.current?.scrollBy({ left: direction * ref.current.clientWidth * 0.82 });
  return (
    <div className={`explore-rail-shell ${wide ? 'wide' : ''}`}>
      <button className="rail-arrow previous" type="button" aria-label={`Voltar em ${label}`} onClick={() => move(-1)}><ChevronLeft /></button>
      <div className="explore-rail" ref={ref} aria-label={label}>{children}</div>
      <button className="rail-arrow next" type="button" aria-label={`Avançar em ${label}`} onClick={() => move(1)}><ChevronRight /></button>
    </div>
  );
}

function Filter({ label, value, onChange, values, labels = {} }: { label: string; value: string; onChange: (value: string) => void; values: string[]; labels?: Record<string, string> }) {
  return <div className="filter-control"><span>{label}</span><Select value={value} onValueChange={(next) => next && onChange(next)}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent>{values.map((item) => <SelectItem key={item} value={item}>{labels[item] ?? item}</SelectItem>)}</SelectContent></Select></div>;
}

function ProfileSection({ title, items }: { title: string; items: string[] }) {
  return <section><h3>{title}</h3><ul>{items.map((item) => <li key={item}>{item}</li>)}</ul></section>;
}
