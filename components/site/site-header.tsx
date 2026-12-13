import { House, Compass, Trophy, Clapperboard, MessagesSquare, ListChecks } from 'lucide-react';
import { DashboardRail } from './dashboard-rail';
import Link from 'next/link';
import { headers } from 'next/headers';
import { ProfileMenu } from '@/components/site/profile-menu';

type Active = 'home' | 'explorar' | 'desafios' | 'videos' | 'quiz' | 'acervo';

export async function SiteHeader({ active, talking }: { active?: Active; talking?: boolean }) {
  const requestHeaders = await headers();
  const accountEmail = requestHeaders.get('oai-authenticated-user-email');
  const email = accountEmail || 'Perfil salvo neste dispositivo';
  const encodedName = requestHeaders.get('oai-authenticated-user-full-name');
  const encoding = requestHeaders.get('oai-authenticated-user-full-name-encoding');
  let name = email.includes('@') ? email.split('@')[0] : 'Visitante';
  if (encodedName && encoding === 'percent-encoded-utf-8') {
    try { name = decodeURIComponent(encodedName); } catch { /* mantém o nome derivado do e-mail */ }
  }

  const pages = [
    { id: 'home', label: 'Estudar', href: '/', icon: House },
    { id: 'explorar', label: 'Explorar', href: '/explorar', icon: Compass },
    { id: 'desafios', label: 'Desafios', href: '/desafios', icon: Trophy },
    { id: 'videos', label: 'Vídeos', href: '/videos', icon: Clapperboard },
    { id: 'quiz', label: 'Quiz', href: '/quiz', icon: ListChecks },
  ];
  return (
    <DashboardRail>
      <nav aria-label="Navegação principal">
        {pages.map(({ id, href, label, icon: Icon }) => (
          <Link key={id} href={href} aria-label={label} aria-current={!talking && active === id ? 'page' : undefined}>
            <Icon/><span>{label}</span>
          </Link>
        ))}
      </nav>
      <Link href="/?modo=conversar" aria-label="Conversar" aria-current={talking ? 'page' : undefined}>
        <MessagesSquare/><span>Conversar</span>
      </Link>
      <ProfileMenu identity={{ name, email }} hostedSession={Boolean(accountEmail)} />
    </DashboardRail>
  );
}
