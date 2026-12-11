'use client';
import Image from 'next/image';
import { useState } from 'react';
import type { Tutor } from '@/data/scientists';

export function Avatar({ tutor, small = false, cover = false }: { tutor: Tutor; small?: boolean; cover?: boolean }) {
  const [failed, setFailed] = useState(false);
  return <span className={`study-avatar${small ? ' small' : ''}${tutor.emblem ? ' topic-avatar' : ''}`} aria-hidden="true">
    {!failed && tutor.avatar
      ? <Image src={tutor.avatar} fill sizes={cover ? '(max-width: 700px) 85vw, 380px' : small ? '42px' : '84px'} alt="" onError={() => setFailed(true)} />
      : <span>{tutor.emblem ?? tutor.name.split(' ').map(n => n[0]).join('')}</span>}
  </span>;
}
