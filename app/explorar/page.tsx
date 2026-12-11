import { Suspense } from 'react';
import { ExploreClient } from '@/components/features/explore-client';
import { SiteHeader } from '@/components/site/site-header';
import { SiteFooter } from '@/components/site/site-footer';

export default function ExplorePage() {
  return <main><SiteHeader active="explorar" /><div className="page-shell explore-shell"><Suspense fallback={<div className="loading-state">Carregando cientistas…</div>}><ExploreClient /></Suspense></div><SiteFooter /></main>;
}
