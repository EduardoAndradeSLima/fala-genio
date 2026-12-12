'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { BrainCircuit, PanelLeftClose } from 'lucide-react';

export function DashboardRail({ children }: { children: ReactNode }) {
  const [pinned, setPinned] = useState(false);
  const [hovered, setHovered] = useState(false);
  const expanded = pinned || hovered;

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
    </header>
  );
}
