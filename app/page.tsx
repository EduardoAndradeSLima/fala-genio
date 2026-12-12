import Link from 'next/link';
import { BookOpen, MessagesSquare } from 'lucide-react';
import { StudyHome } from '@/components/features/study-home';
import { StudyShell } from '@/components/study/shell';
import { Catalog } from '@/components/study/catalog';
import { SiteHeader } from '@/components/site/site-header';
import { SiteFooter } from '@/components/site/site-footer';
import './home.css';

export default async function Home({ searchParams }: { searchParams: Promise<{ modo?: string }> }) {
  const talking = (await searchParams).modo === 'conversar';
  return (
    <>
      <SiteHeader active="home" />
      <nav className="home-switch" aria-label="Modo de aprendizado">
        <Link href="/" aria-current={!talking ? 'page' : undefined}><BookOpen size={17}/>Estudar</Link>
        <Link href="/?modo=conversar" aria-current={talking ? 'page' : undefined}><MessagesSquare size={17}/>Conversar</Link>
      </nav>
      {talking ? <StudyShell><Catalog /></StudyShell> : <main><StudyHome /></main>}
      <SiteFooter />
    </>
  );
}
