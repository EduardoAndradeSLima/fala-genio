import Link from 'next/link';
import { Library } from 'lucide-react';
import { StudyHome } from '@/components/features/study-home';
import { StudyShell } from '@/components/study/shell';
import { Catalog } from '@/components/study/catalog';
import { SiteHeader } from '@/components/site/site-header';

import './home.css';

export default async function Home({ searchParams }: { searchParams: Promise<{ modo?: string }> }) {
  const talking = (await searchParams).modo === 'conversar';
  return (
    <div className="campus">
      <SiteHeader active="home" dashboard talking={talking} />
      <nav className="home-switch" aria-label="Modo de aprendizado">
        <Link href="/" aria-current={!talking ? 'page' : undefined}>Estudar</Link>
        <Link href="/?modo=conversar" aria-current={talking ? 'page' : undefined}>Conversar</Link>
      </nav>
      {talking ? <StudyShell><Catalog /></StudyShell> : <main><StudyHome /></main>}
      <Link className="library" href="/acervo"><Library size={16}/> Acervo</Link>
    </div>
  );
}
