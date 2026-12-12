'use client';

import { useProfile } from '@/hooks/use-profile';
import { useProgress } from '@/hooks/use-progress';
import { ArrowUpRight, Trophy, BookOpen, Play, Target, Flame, Star } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { HomeProgress } from '@/components/features/home-progress';
import { scientists } from '@/app/data/scientists';

const featured = scientists.find((scientist) => scientist.id === 'marie-curie')!;
const recommendations = ['ada-lovelace', 'katherine-johnson', 'rosalind-franklin'].map((id) => scientists.find((scientist) => scientist.id === id)!);

export function StudyHome({ collection = false }) {
  const { profile } = useProfile();
  const { progress } = useProgress();
  const name = profile.displayName.trim().split(' ')[0];
  if (!collection) {
    const daily = 'grandes-descobertas';
    const done = progress.completed.includes(daily);
    const action = done ? 'Refazer desafio' : progress.started[daily] ? 'Continuar desafio' : 'Começar desafio';
    const sections = [
      {
        title: 'Explorar matérias', art: 'cube', href: '/explorar',
        description: 'Conheça novas ideias e as pessoas por trás das descobertas.',
        links: [
          { icon: BookOpen, label: 'Conhecer Marie Curie', href: '/explorar?cientista=marie-curie' },
          { icon: Play, label: 'Vídeos curtos', href: '/videos' },
        ],
      },
      {
        title: 'Desafio do dia', art: 'atom', href: '/desafios',
        description: 'As grandes descobertas da ciência. Dez perguntas em cinco minutos.',
        links: [
          { icon: Trophy, label: action, href: '/quiz?desafio=' + daily + (done ? '&refazer=1' : '') },
          { icon: Target, label: 'Todos os desafios', href: '/desafios' },
        ],
      },
      {
        title: 'Meu progresso', art: 'stack', href: '/desafios',
        description: 'Acompanhe sua sequência de estudos e confira o ranking semanal.',
        links: [
          { icon: Flame, label: progress.streak + (progress.streak === 1 ? ' dia de sequência' : ' dias de sequência'), href: '/desafios' },
          { icon: Star, label: progress.xp.toLocaleString('pt-BR') + ' XP acumulados', href: '/desafios' },
        ],
      },
    ];
    return (
      <div className="desk">
        <h1>{name ? <>Boas-vindas, <span>{name}!</span></> : <>Fala, <span>Gênio!</span></>}</h1>
        <div className="desk-grid">
          {sections.map(section => (
            <section key={section.art}>
              <Link href={section.href}>
                <Image src={'/study-' + section.art + '.png'} width={200} height={200} alt="" priority/>
                <h2>{section.title}</h2>
                <p>{section.description}</p>
              </Link>
              {section.links.map(({ icon: Icon, label, href }) => (
                <Link className="desk-action" key={label} href={href}><Icon size={20}/>{label}<ArrowUpRight size={15}/></Link>
              ))}
            </section>
          ))}
        </div>
        <h2>Recomendadas para você</h2>
        <div className="desk-grid">
          {recommendations.map(item => (
            <Link className="desk-action" key={item.id} href={'/explorar?cientista=' + item.id}>
              <Image src={item.image} width={42} height={42} alt=""/>{item.name}<ArrowUpRight size={16}/>
            </Link>
          ))}
        </div>
      </div>
    );
  }
  return (
      <section className="home-shell">
        <div className="home-copy">
          <span className="eyebrow">{collection ? 'Fala, Gênio · Coleção de ciência' : 'Fala, Gênio'}</span>
          <h1>{collection ? 'Conheça as mulheres que transformaram a ciência.' : 'O que você quer aprender hoje?'}</h1>
          <p>{collection ? 'Explore trajetórias, teste seus conhecimentos e avance no ranking a cada descoberta.' : 'Explore as matérias, pratique com desafios e acompanhe seu progresso.'}</p>
          <div className="home-actions">
            <Link className="button-primary" href="/explorar">{collection ? 'Explorar cientistas' : 'Explorar matérias'} <ArrowRight size={18} /></Link>
            <Link className="button-secondary" href="/desafios">Ver desafios</Link>
          </div>
        </div>

        <article className="featured-card">
          <div className="portrait-block portrait-green"><Image src={featured.image} alt={featured.alt} fill sizes="220px" priority /></div>
          <div>
            <span className="chip">Cientista em destaque</span>
            <h2>Marie Curie</h2>
            <p>Pioneira no estudo da radioatividade e primeira pessoa a receber dois Prêmios Nobel.</p>
            <Link href="/explorar?cientista=marie-curie">Conhecer trajetória <ArrowRight size={16} /></Link>
          </div>
        </article>

        <section className="daily-card" aria-labelledby="daily-title">
          <div>
            <span className="eyebrow">Desafio do dia</span>
            <h2 id="daily-title">As grandes descobertas da ciência</h2>
            <p>10 perguntas · 5 minutos · +250 XP</p>
          </div>
          <Link className="button-primary" href="/quiz?desafio=grandes-descobertas">Começar desafio</Link>
        </section>

        <HomeProgress />

        <section className="recommendations" aria-labelledby="recommended-title">
          <div className="section-heading">
            <div><h2 id="recommended-title">Recomendadas para você</h2><p>Continue explorando novas trajetórias.</p></div>
            <Link href="/explorar">Ver todas <ArrowRight size={16} /></Link>
          </div>
          <div className="recommendation-grid">
            {recommendations.map((item) => (
              <Link className="scientist-card" href={`/explorar?cientista=${item.id}`} key={item.id}>
                <div className={`portrait-block portrait-${item.tone}`}><Image src={item.image} alt={item.alt} fill sizes="(max-width: 560px) calc(100vw - 32px), 33vw" /></div>
                <h3>{item.name}</h3>
                <span className="chip">{item.area}</span>
              </Link>
            ))}
          </div>
        </section>
      </section>
  );
}
