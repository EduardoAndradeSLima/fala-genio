'use client';
import { useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Atom, BookOpen, Dna, Orbit, Play, MessageCircle } from 'lucide-react';
import { tutors } from '@/data/scientists';
import { scientists } from '@/app/data/scientists';
import { readHistory } from '@/lib/study-history';
import { Avatar } from './avatar';

const subscribe = () => () => {};
const subjectIcons = { 'Física e Química': Atom, Matemática: Orbit, Biologia: Dna };
export function Catalog() {
  const [subject, setSubject] = useState('Todas');
  const mounted = useSyncExternalStore(subscribe, () => true, () => false);
  const continuing = mounted ? tutors.filter(t => {
    const history = readHistory(t.slug);
    return history.explain.length + history.quiz.length > 0;
  }) : [];
  return <div className="study-hub">
    <header className="hub-intro">
      <div className="hub-intro-copy">
        <span className="hub-eyebrow"><Atom size={17}/> Ciência para quem tem curiosidade</span>
        <h1>Uma boa pergunta<br/>muda tudo.</h1>
        <p>Estude conversando com quem fez história na ciência.</p>
        <a className="hub-start" href="#cientistas">Escolher minha cientista <ArrowRight size={18}/></a>
        <span className="hub-start-note">Sem cadastro. No seu ritmo.</span>
      </div>
      <Link href="/chat/marie-curie" className="intro-scene" aria-label="Começar uma conversa com Marie Curie">
        <span className="scene-orbit" aria-hidden="true"/>
        <span className="scene-atom" aria-hidden="true"><Atom size={36} strokeWidth={1.5}/></span>
        <span className="scene-portrait"><Avatar tutor={tutors[0]} cover/></span>
        <span className="scene-question"><MessageCircle size={20}/><span>O que acontece<br/><strong>dentro de um átomo?</strong></span></span>
        <span className="scene-caption">Descubra com Marie Curie <ArrowRight size={16}/></span>
      </Link>
    </header>
    <section id="cientistas" className="hub-section" aria-labelledby="tutors-title">
      <div className="hub-heading"><div><h2 id="tutors-title">Escolha sua próxima descoberta</h2><p>Grandes cientistas. Novas formas de aprender.</p></div><span className="tutor-count"><MessageCircle size={14}/> 3 tutoras com IA</span></div>
      <div className="study-filters" aria-label="Filtrar por matéria">{['Todas', ...tutors.map(t => t.subject)].map(value =>
        <button key={value} aria-pressed={subject === value} onClick={() => setSubject(value)}>{value}</button>)}</div>
      <div className="tutor-grid">{tutors.filter(t => subject === 'Todas' || t.subject === subject).map(t => {
        const SubjectIcon = subjectIcons[t.subject as keyof typeof subjectIcons];
        return (
        <Link className="tutor-card" href={'/chat/' + t.slug} key={t.slug}>
          <div className="tutor-cover"><Avatar tutor={t} cover/><span><SubjectIcon size={15}/> {t.subject}</span></div>
          <div className="tutor-copy"><h3>{t.name}</h3><p>{t.tagline}</p><span>Vamos aprender <ArrowRight size={17}/></span></div>
        </Link>);
      })}</div>
      <p className="simulation-note">Personagens educativos com IA, inspirados em fontes históricas.</p>
    </section>
    {continuing.length > 0 && <section className="hub-section">
      <div className="hub-heading"><h2>Continue sua conversa</h2></div>
      <div className="resume-grid">{continuing.map(t => <Link key={t.slug} href={'/chat/' + t.slug} className="resume-card"><Avatar tutor={t} small/><div><strong>{t.name}</strong><small>Retomar de onde você parou</small></div><ArrowRight size={18}/></Link>)}</div>
    </section>}
    <section className="discovery-feature">
      <div><span className="hub-eyebrow"><Orbit size={18}/> Uma história para explorar</span><h2>O caminho até a Lua<br/>começou no papel.</h2><p>Conheça Katherine Johnson, investigue os cálculos das missões espaciais e teste o que aprendeu.</p><div className="journey-actions">
        <Link href="/explorar?cientista=katherine-johnson"><BookOpen size={17}/> Conhecer a história</Link>
        <Link href="/quiz?desafio=corrida-espacial">Testar conhecimentos <ArrowRight size={17}/></Link>
      </div></div><Image src="/scientists/katherine-johnson.webp" alt="Retrato de Katherine Johnson" width={400} height={400}/>
    </section>
    <section className="hub-section">
      <div className="hub-heading"><div><h2>Elas mudaram o mundo</h2><p>Conheça as histórias por trás das descobertas.</p></div><Link href="/explorar">Ver todas <ArrowRight size={16}/></Link></div>
      <div className="history-rail">{scientists.filter(s => ['ada-lovelace','bertha-lutz','tu-youyou','johanna-dobereiner'].includes(s.id)).map(s =>
        <Link href={'/explorar?cientista=' + s.id} key={s.id}><Image src={s.image} alt={s.alt} width={280} height={260}/><small>{s.area}</small><h3>{s.name}</h3><p>{s.short}</p></Link>)}</div>
    </section>
    <div className="hub-paths">
      <Link href="/videos"><span className="path-icon"><Play/></span><div><h2>Dê play na curiosidade</h2><p>Vídeos curtos para descobrir algo novo.</p></div><ArrowRight/></Link>
      <Link href="/desafios"><span className="path-icon"><BookOpen/></span><div><h2>Hora de se desafiar</h2><p>Teste o que aprendeu e conquiste XP.</p></div><ArrowRight/></Link>
    </div>
    <footer className="hub-footer"><span>Ciência Delas</span><Link href="/creditos">Fontes e créditos</Link><Link href="/privacidade">Privacidade</Link></footer>
  </div>;
}
