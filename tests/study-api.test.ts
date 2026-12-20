import { studyDay } from '../lib/study-day';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createStudyApi } from '../server/study-api';
import { DEFAULT_PROGRESS } from '../lib/progress';

const generate = vi.hoisted(() => vi.fn());
vi.mock('groq-sdk', () => ({
  default: class {
    chat = { completions: { create: generate } };
  },
}));

describe('Votrix e persistência Duraxis', { timeout: 30000 }, () => {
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
    vi.stubEnv("GROQ_API_KEY", "test-only");
    generate.mockResolvedValue([{ choices: [{ delta: { content: "texto gerado" } }] }]);
    await start();
  });

  afterEach(async () => {
    vi.unstubAllEnvs();
    generate.mockReset();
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
    expect(await quiz.text()).toBe('texto gerado');
    expect(generate).toHaveBeenCalledOnce();
    expect((await request('/api/study/history/portugues', cookie, 'PUT', {
      version: 1, value: { mode: 'explain', quiz: [], explain: [{ role: 'admin', content: 'Invalida' }] },
    })).status).toBe(400);
    expect(await (await request('/api/study/history/portugues', cookie)).json()).toBeNull();
  });
  it('envia a apresentação e as respostas curtas ao modelo com o histórico intacto', async () => {
    const cookie = await guest();
    const messages = [{ role: 'user', content: 'Qual seu nome?' }];
    for (const offer of ['', 'Quer calcular o tempo de viagem?', 'A distância é de 15 km?']) {
      if (offer) messages.push({ role: 'assistant', content: offer }, { role: 'user', content: 'sim' });
      const result = await request('/api/chat', cookie, 'POST', {
        tutorSlug: 'katherine-johnson', mode: 'explain', messages,
      });
      expect(await result.text()).toBe('texto gerado');
      expect(generate.mock.lastCall?.[0].messages.slice(1)).toEqual(messages);
    }
    expect(generate).toHaveBeenCalledTimes(3);
  });
  it('valida respostas, ignora XP declarado e mantém ranking voluntário sem duplicatas', async () => {
    const cookie = await guest();
    const visitor = await guest();
    const path = '/api/study/ranking';
    const ranking = async (session: string) => (await request(path, session)).json();
    const day = studyDay(new Date());
    const challenge = day.daily;
    const answers = challenge.questions.map(q => q.correct);
    const save = (version: number, list: number[]) => request('/api/study/progress', cookie, 'PUT', {
      version, value: { ...DEFAULT_PROGRESS, xp: 999999, submissions: { [challenge.id]: { date: day.date, answers: list } } },
    });
    await save(1, [999]);
    expect((await ranking(cookie)).points).toBe(0);
    const results = await Promise.all([save(2, answers), save(3, answers)]);
    expect(results.map(r => r.status)).toEqual([200, 200]);
    expect(await ranking(cookie)).toMatchObject({ points: challenge.xp, joined: false, rows: [] });
    expect((await request(path, cookie, 'PUT', { joined: true })).status).toBe(200);
    expect((await ranking(visitor)).rows).toMatchObject([{ place: 1, points: challenge.xp, own: false }]);
    await request(path, cookie, 'PUT', { joined: false });
    expect((await ranking(visitor)).rows).toEqual([]);
  });
});
