import { Suspense } from 'react';
import { QuizClient } from '@/components/features/quiz-client';
import { SiteHeader } from '@/components/site/site-header';
import { SiteFooter } from '@/components/site/site-footer';

export default function QuizPage() {
  return <main><SiteHeader active="quiz" /><div className="page-shell quiz-shell"><Suspense fallback={<div className="loading-state">Preparando perguntas…</div>}><QuizClient /></Suspense></div><SiteFooter /></main>;
}
