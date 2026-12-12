import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { HomeProgress } from '@/components/features/home-progress';
import { scientists } from '@/app/data/scientists';

const featured = scientists.find((scientist) => scientist.id === 'marie-curie')!;
const recommendations = ['ada-lovelace', 'katherine-johnson', 'rosalind-franklin'].map((id) => scientists.find((scientist) => scientist.id === id)!);

export function StudyHome({ collection = false }) {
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
