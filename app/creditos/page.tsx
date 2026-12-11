import Image from 'next/image';
import { scientists } from '@/app/data/scientists';
import { SiteFooter } from '@/components/site/site-footer';
import { SiteHeader } from '@/components/site/site-header';

export default function CreditsPage() {
  return (
    <main>
      <SiteHeader />
      <article className="page-shell credits-shell">
        <header><span className="eyebrow">Transparência</span><h1>Créditos e fontes</h1><p>Retratos, licenças e referências científicas utilizadas na plataforma.</p></header>
        <section><h2>Imagens</h2><div className="credit-list">{scientists.map((scientist) => <article key={scientist.id}><div><Image src={scientist.image} alt="" fill sizes="64px" /></div><p><strong>{scientist.name}</strong><span>{scientist.imageCredit}</span><a href={scientist.imageSource} target="_blank" rel="noreferrer">{scientist.imageLicense} · Ver arquivo original</a></p></article>)}</div></section>
        <section><h2>Vídeos editoriais</h2><p className="credits-note">Os seis minidocumentários da coleção de ciência foram produzidos a partir dos retratos creditados acima. A animação, a montagem e as legendas educativas são originais; os vídeos não possuem narração.</p></section>
        <section><h2>Conteúdo científico</h2><div className="reference-list">{scientists.map((scientist) => <div key={scientist.id}><strong>{scientist.name}</strong>{scientist.sources.map((source) => <a href={source.url} target="_blank" rel="noreferrer" key={source.url}>{source.label}</a>)}</div>)}</div></section>
      </article>
      <SiteFooter />
    </main>
  );
}
