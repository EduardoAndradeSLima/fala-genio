import { StudyHome } from '@/components/features/study-home';
import { SiteHeader } from '@/components/site/site-header';
import { SiteFooter } from '@/components/site/site-footer';

export default function Acervo() {
  return <main><SiteHeader active="acervo" /><StudyHome collection /><SiteFooter /></main>;
}
