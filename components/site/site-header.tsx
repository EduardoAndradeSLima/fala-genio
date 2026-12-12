import Link from 'next/link';
import { headers } from 'next/headers';
import { MobileNav } from '@/components/site/mobile-nav';
import { ProfileMenu } from '@/components/site/profile-menu';

type Active = 'home' | 'explorar' | 'desafios' | 'videos' | 'quiz';

export async function SiteHeader({ active }: { active?: Active }) {
  const requestHeaders = await headers();
  const accountEmail = requestHeaders.get('oai-authenticated-user-email');
  const email = accountEmail || 'Perfil salvo neste dispositivo';
  const encodedName = requestHeaders.get('oai-authenticated-user-full-name');
  const encoding = requestHeaders.get('oai-authenticated-user-full-name-encoding');
  let name = email.includes('@') ? email.split('@')[0] : 'Visitante';
  if (encodedName && encoding === 'percent-encoded-utf-8') {
    try { name = decodeURIComponent(encodedName); } catch { /* mantém o nome derivado do e-mail */ }
  }

  return (
    <header className="site-header">
      <nav className="top-nav" aria-label="Navegação principal">
        <Link className="brand" href="/" aria-label="Fala, Gênio - início">Fala, Gênio</Link>
        <Link className={active === 'home' ? 'active' : ''} href="/">Início</Link>
        {active !== 'home' && <Link href="/?modo=conversar">Conversar com IA</Link>}
        <Link className={active === 'explorar' ? 'active' : ''} href="/explorar">Explorar</Link>
        <Link className={active === 'desafios' ? 'active' : ''} href="/desafios">Desafios</Link>
        <Link className={active === 'videos' ? 'active' : ''} href="/videos">Vídeos curtos</Link>
      </nav>
      <Link className={`quiz-link ${active === 'quiz' ? 'active' : ''}`} href="/quiz">Quiz</Link>
      <MobileNav active={active} />
      <ProfileMenu identity={{ name, email }} hostedSession={Boolean(accountEmail)} />
    </header>
  );
}
