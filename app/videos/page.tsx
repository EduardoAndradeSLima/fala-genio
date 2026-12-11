import { VideosClient } from '@/components/features/videos-client';
import { SiteHeader } from '@/components/site/site-header';
import { SiteFooter } from '@/components/site/site-footer';

export default function VideosPage() {
  return <main><SiteHeader active="videos" /><div className="page-shell video-shell"><VideosClient /></div><SiteFooter /></main>;
}
