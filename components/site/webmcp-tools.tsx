'use client';

import { useEffect } from 'react';
import { challenges } from '@/app/data/challenges';
import { scientists } from '@/app/data/scientists';

declare global {
  interface Document {
    modelContext?: {
      registerTool(tool: {
        name: string;
        title: string;
        description: string;
        inputSchema: object;
        annotations: { readOnlyHint: boolean; untrustedContentHint: boolean };
        execute(input: unknown): unknown;
      }, options?: { signal?: AbortSignal }): void | Promise<void>;
    };
  }
}

export function WebMCPTools() {
  useEffect(() => {
    const context = document.modelContext;
    if (!context?.registerTool) return;
    const lifecycle = new AbortController();
    const challengeIds = challenges.map(({ id }) => id);
    const scientistIds = scientists.map(({ id }) => id);
    void Promise.resolve(context.registerTool({
      name: 'start_science_challenge',
      title: 'Começar desafio',
      description: 'Abre um desafio educacional da Ciência Delas pelo identificador.',
      inputSchema: { type: 'object', properties: { challengeId: { type: 'string', enum: challengeIds } }, required: ['challengeId'], additionalProperties: false },
      annotations: { readOnlyHint: false, untrustedContentHint: false },
      execute(input) {
        const id = (input as { challengeId?: string }).challengeId;
        if (!id || !challengeIds.includes(id)) throw new Error('Desafio inválido.');
        window.location.assign(`/quiz?desafio=${encodeURIComponent(id)}`);
        return { challengeId: id, status: 'opened' };
      },
    }, { signal: lifecycle.signal })).catch(() => undefined);
    void Promise.resolve(context.registerTool({
      name: 'open_scientist_profile',
      title: 'Abrir perfil científico',
      description: 'Abre o perfil completo de uma cientista da coleção.',
      inputSchema: { type: 'object', properties: { scientistId: { type: 'string', enum: scientistIds } }, required: ['scientistId'], additionalProperties: false },
      annotations: { readOnlyHint: true, untrustedContentHint: false },
      execute(input) {
        const id = (input as { scientistId?: string }).scientistId;
        if (!id || !scientistIds.includes(id)) throw new Error('Cientista inválida.');
        window.location.assign(`/explorar?cientista=${encodeURIComponent(id)}`);
        return { scientistId: id, status: 'opened' };
      },
    }, { signal: lifecycle.signal })).catch(() => undefined);
    return () => lifecycle.abort();
  }, []);
  return null;
}
