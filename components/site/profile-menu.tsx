'use client';

import { useEffect, useRef, useState, type SyntheticEvent } from 'react';
import Image from 'next/image';
import { LogOut, Settings, UserRoundPen } from 'lucide-react';
import { scientists } from '@/app/data/scientists';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useProfile } from '@/hooks/use-profile';
import { useProgress } from '@/hooks/use-progress';
import { progressStorage } from '@/lib/progress-storage';
import { clearHistories } from '@/lib/study-history';
import { endStudySession } from '@/lib/study-sync';

type Identity = { name: string; email: string };
type Panel = 'profile' | 'settings' | null;

export function ProfileMenu({ identity, hostedSession }: { identity: Identity; hostedSession: boolean }) {
  const [hovered, setHovered] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [panel, setPanel] = useState<Panel>(null);
  const [draftName, setDraftName] = useState('');
  const [draftAvatar, setDraftAvatar] = useState('katherine-johnson');
  const areaRef = useRef<HTMLDivElement>(null);
  const { profile, update, reset: resetProfile } = useProfile();
  const { reset: resetProgress } = useProgress();
  const avatar = scientists.find((scientist) => scientist.id === profile.avatarId) ?? scientists[2];
  const displayName = profile.displayName || identity.name;
  const open = hovered || pinned;

  useEffect(() => {
    document.documentElement.dataset.reducedMotion = String(profile.reducedMotion);
  }, [profile.reducedMotion]);

  useEffect(() => {
    const close = (event: PointerEvent) => {
      if (!areaRef.current?.contains(event.target as Node)) setPinned(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setPinned(false);
    };
    document.addEventListener('pointerdown', close);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', close);
      document.removeEventListener('keydown', escape);
    };
  }, []);

  function openProfileEditor() {
    setDraftName(displayName);
    setDraftAvatar(profile.avatarId);
    setPanel('profile');
    setPinned(false);
  }

  function saveProfile(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    update((current) => ({ ...current, displayName: draftName.trim().slice(0, 60), avatarId: draftAvatar }));
    setPanel(null);
  }

  async function signOutLocalProfile() {
    if (!window.confirm('Sair e apagar perfil, progresso e conversas desta sessão?')) return;
    try {
      await endStudySession();
    } catch {
      window.alert('Não foi possível encerrar a sessão. Verifique sua conexão e tente novamente.');
      return;
    }
    resetProfile();
    progressStorage.clear();
    clearHistories();
    window.location.assign('/');
  }

  return (
    <>
      <div className="profile-area" ref={areaRef} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
        <button className="profile-trigger" type="button" aria-label={`Abrir menu de ${displayName}`} aria-haspopup="menu" aria-expanded={open} onClick={() => setPinned((current) => !current)}>
          <Image src={avatar.image} alt="" fill sizes="72px" />
          <span className="rail-name">{displayName}</span>
        </button>
        <div className={`profile-popover ${open ? 'open' : ''}`} role="menu" aria-label="Opções da conta">
          <div className="profile-summary">
            <Image src={avatar.image} alt="" width={46} height={46} />
            <div><strong>{displayName}</strong><span>{identity.email}</span></div>
          </div>
          <button type="button" role="menuitem" onClick={openProfileEditor}><UserRoundPen size={17} /> Editar perfil</button>
          <button type="button" role="menuitem" onClick={() => { setPanel('settings'); setPinned(false); }}><Settings size={17} /> Configurações</button>
          {hostedSession ? <>
            {/* oxlint-disable-next-line next/no-html-link-for-pages -- a saída da sessão precisa ser uma navegação de nível superior sem prefetch */}
            <a className="logout-action" role="menuitem" href="/signout-with-chatgpt?return_to=/" target="_top"><LogOut size={17} /> Sair da conta</a>
          </> : <button className="logout-action" type="button" role="menuitem" onClick={signOutLocalProfile}><LogOut size={17} /> Sair da conta</button>}
        </div>
      </div>

      <Dialog open={panel === 'profile'} onOpenChange={(next) => !next && setPanel(null)}>
        <DialogContent className="account-dialog">
          <DialogHeader><DialogTitle>Editar perfil</DialogTitle><DialogDescription>Personalize como você aparece no Fala, Gênio.</DialogDescription></DialogHeader>
          <form onSubmit={saveProfile} className="account-form">
            <label><span>Nome de exibição</span><input value={draftName} onChange={(event) => setDraftName(event.target.value)} maxLength={60} required /></label>
            <fieldset><legend>Foto de perfil</legend><div className="avatar-picker">{scientists.slice(0, 8).map((scientist) => <label key={scientist.id} title={scientist.name}><input type="radio" name="avatar" value={scientist.id} checked={draftAvatar === scientist.id} onChange={() => setDraftAvatar(scientist.id)} /><Image src={scientist.image} alt={`Usar ${scientist.name} como foto de perfil`} fill sizes="70px" /></label>)}</div></fieldset>
            <div className="account-actions"><button type="button" onClick={() => setPanel(null)}>Cancelar</button><button className="button-primary" type="submit">Salvar alterações</button></div>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={panel === 'settings'} onOpenChange={(next) => !next && setPanel(null)}>
        <DialogContent className="account-dialog">
          <DialogHeader><DialogTitle>Configurações</DialogTitle><DialogDescription>Preferências salvas neste navegador.</DialogDescription></DialogHeader>
          <div className="settings-list">
            <div className="settings-option"><label htmlFor="captions"><strong>Legendas nos vídeos</strong><span>Exibe as legendas em português quando disponíveis.</span></label><input id="captions" type="checkbox" checked={profile.captions} onChange={(event) => update((current) => ({ ...current, captions: event.target.checked }))} /></div>
            <div className="settings-option"><label htmlFor="reduced-motion"><strong>Reduzir movimentos</strong><span>Desativa transições e movimentos não essenciais.</span></label><input id="reduced-motion" type="checkbox" checked={profile.reducedMotion} onChange={(event) => update((current) => ({ ...current, reducedMotion: event.target.checked }))} /></div>
          </div>
          <button className="reset-progress" type="button" onClick={() => { if (window.confirm('Zerar XP, sequência, desafios, curtidas e itens salvos neste navegador?')) resetProgress(); }}>Zerar todo o progresso</button>
          <button className="button-primary settings-done" type="button" onClick={() => setPanel(null)}>Concluir</button>
        </DialogContent>
      </Dialog>
    </>
  );
}
