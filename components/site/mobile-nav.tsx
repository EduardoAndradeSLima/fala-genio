'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';

type Active = 'home' | 'explorar' | 'desafios' | 'videos' | 'quiz';

const links: Array<{ href: string; label: string; id: Active }> = [
  { href: '/', label: 'Início e tutoria com IA', id: 'home' },
  { href: '/explorar', label: 'Explorar', id: 'explorar' },
  { href: '/desafios', label: 'Desafios', id: 'desafios' },
  { href: '/videos', label: 'Vídeos curtos', id: 'videos' },
  { href: '/quiz', label: 'Quiz', id: 'quiz' },
];

export function MobileNav({ active }: { active?: Active }) {
  const [open, setOpen] = useState(false);
  const areaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const closeOutside = (event: PointerEvent) => {
      if (!areaRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const closeWithEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('pointerdown', closeOutside);
    document.addEventListener('keydown', closeWithEscape);
    return () => {
      document.removeEventListener('pointerdown', closeOutside);
      document.removeEventListener('keydown', closeWithEscape);
    };
  }, []);

  return (
    <div className="mobile-nav" ref={areaRef}>
      <button
        className="mobile-nav-trigger"
        type="button"
        aria-label={open ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
        aria-controls="mobile-navigation"
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
      >
        {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </button>
      <nav id="mobile-navigation" className={`mobile-nav-menu ${open ? 'open' : ''}`} aria-label="Navegação no celular">
        {links.map((link) => (
          <Link key={link.id} className={active === link.id ? 'active' : ''} href={link.href} onClick={() => setOpen(false)}>
            {link.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
