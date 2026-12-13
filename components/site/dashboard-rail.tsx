'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { BrainCircuit, PanelLeftClose, Sun, Moon } from 'lucide-react';

export function DashboardRail({ children }: { children: ReactNode }) {
  const [pinned, setPinned] = useState(false);
  const [hovered, setHovered] = useState(false);
  const expanded = pinned || hovered;

  function toggleTheme() {
    const root = document.documentElement;
    const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = theme;
    document.cookie = 'fg-theme=' + theme + '; Path=/; Max-Age=31536000; SameSite=Lax';
  }

  function close() {
    setPinned(false);
    setHovered(false);
  }

  useEffect(() => {
    if (!expanded) return;
    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') close();
    }
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [expanded]);

  return (
    <header
      className="rail"
      data-expanded={expanded}
      onPointerEnter={event => {
        if (event.pointerType === 'mouse') setHovered(true);
      }}
      onPointerLeave={() => setHovered(false)}
    >
      <button
        className="rail-toggle"
        aria-expanded={expanded}
        aria-label={pinned ? 'Recolher menu' : 'Fixar menu aberto'}
        onClick={() => pinned ? close() : setPinned(true)}
      >
        <BrainCircuit size={22}/>
        <strong>Fala, Gênio</strong>
        <PanelLeftClose size={16}/>
      </button>
      {children}
      <button type="button" className="theme-toggle" onClick={toggleTheme}>
        <Moon size={18}/><span>Tema escuro</span>
        <Sun size={18}/><span>Tema claro</span>
      </button>
    </header>
  );
}
