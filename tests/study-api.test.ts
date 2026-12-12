import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { createStudyApi } from '../server/study-api';
import { DEFAULT_PROGRESS } from '../lib/progress';

describe('Votrix e persistência Duraxis', () => {
  let directory: string;
  let api: Awaited<ReturnType<typeof createStudyApi>>;
  let address: string;

  async function start() {
    api = await createStudyApi({ directory });
    const server = await api.listen(0);
    const binding = server.address();
    if (!binding || typeof binding === 'string') throw new Error('A API de teste não iniciou');
    address = `http://127.0.0.1:${binding.port}`;
  }

  async function guest() {
    const response = await fetch(address + '/api/study/session');
    expect(response.status).toBe(204);
    const cookie = response.headers.get('set-cookie');
    expect(cookie).toContain('HttpOnly');
    return cookie!.split(';')[0];
  }

  function request(path: string, cookie: string, method = 'GET', body?: unknown) {
    return fetch(address + path, {
      method,
      headers: { cookie, 'Content-Type': 'application/json' },
      ...(body === undefined ? {} : { body: JSON.stringify(body) }),
    });
  }

  beforeEach(async () => {
    directory = await mkdtemp(join(tmpdir(), 'fala-genio-test-'));
    await start();
  });

  afterEach(async () => {
    await api?.close();
    await rm(directory, { recursive: true, force: true });
  });

  it('restaura progresso e conversa após reiniciar e não permite acesso a outra sessão', async () => {
    const cookie = await guest();
    const other = await guest();
    const progress = { version: 100, value: { ...DEFAULT_PROGRESS, xp: 120 } };
    const history = { version: 101, value: { mode: 'explain', quiz: [], explain: [
      { role: 'user', content: 'O que é uma metáfora?' },
      { role: 'assistant', content: 'Uma comparação implícita.' },
    ] } };

    expect((await request('/api/study/progress', cookie, 'PUT', progress)).status).toBe(200);
    expect((await request('/api/study/history/portugues', cookie, 'PUT', history)).status).toBe(200);
    expect(await (await request('/api/study/progress', other)).json()).toBeNull();
    expect((await request('/api/study/progress', '')).status).toBe(401);

    await api.close();
    await start();
    expect(await (await request('/api/study/progress', cookie)).json()).toEqual(progress);
    expect(await (await request('/api/study/history/portugues', cookie)).json()).toEqual(history);
  });

  it('preserva uma edição mais recente e encerra o acesso quando a sessão é apagada', async () => {
    const cookie = await guest();
    const current = { version: 20, value: { ...DEFAULT_PROGRESS, xp: 200 } };
    await request('/api/study/progress', cookie, 'PUT', current);
    const stale = await request('/api/study/progress', cookie, 'PUT', { version: 19, value: DEFAULT_PROGRESS });
    expect(await stale.json()).toEqual(current);
    expect((await request('/api/study/session', cookie, 'DELETE')).status).toBe(204);
    expect((await request('/api/study/progress', cookie)).status).toBe(401);
    const replacement = await guest();
    expect(await (await request('/api/study/progress', replacement)).json()).toBeNull();
  });

  it('encaminha o quiz pelo Votrix e rejeita conteúdo inválido antes de gravar', async () => {
    const cookie = await guest();
    const quiz = await request('/api/chat', cookie, 'POST', {
      tutorSlug: 'matematica', mode: 'quiz',
      messages: [{ role: 'user', content: 'Quero um quiz de classificação de triângulos.' }],
    });
    expect(quiz.status).toBe(200);
    expect(await quiz.text()).toContain('Pergunta 1/3');
    expect((await request('/api/study/history/portugues', cookie, 'PUT', {
      version: 1, value: { mode: 'explain', quiz: [], explain: [{ role: 'admin', content: 'Invalida' }] },
    })).status).toBe(400);
    expect(await (await request('/api/study/history/portugues', cookie)).json()).toBeNull();
  });
});
