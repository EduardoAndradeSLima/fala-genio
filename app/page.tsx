import { StudyShell } from '@/components/study/shell';
import { Catalog } from '@/components/study/catalog';
import { SiteHeader } from '@/components/site/site-header';
export default function Home() {
  return <StudyShell><SiteHeader active="home"/><Catalog /></StudyShell>;
}
