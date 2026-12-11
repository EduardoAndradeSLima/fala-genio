import { ChallengesClient } from '@/components/features/challenges-client';
import { SiteHeader } from '@/components/site/site-header';
import { SiteFooter } from '@/components/site/site-footer';

export default function ChallengesPage() {
  return <main><SiteHeader active="desafios" /><div className="page-shell"><ChallengesClient /></div><SiteFooter /></main>;
}
