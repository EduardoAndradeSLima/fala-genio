import { notFound } from 'next/navigation';
import type { Viewport } from 'next';
import { tutors } from '@/data/scientists';
import { StudyShell } from '@/components/study/shell';
import { Chat } from '@/components/study/chat';

export const viewport: Viewport = { width: 'device-width', initialScale: 1, interactiveWidget: 'resizes-content' };

export default async function ChatPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tutor = tutors.find(t => t.slug === slug);
  if (!tutor) notFound();
  return <StudyShell><Chat tutor={tutor} key={slug} /></StudyShell>;
}
