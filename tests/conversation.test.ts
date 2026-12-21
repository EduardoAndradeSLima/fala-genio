import { chatWindow, compactHistory } from '../lib/study-state';
import { afterEach, expect, it, vi } from 'vitest';
import { availableTutors } from '../data/study-topics';
import { answerChat } from '../server/chat';
import { scenarios } from './conversation-cases';

const generate = vi.hoisted(() => vi.fn());
vi.mock('groq-sdk', () => ({
  default: class {
    chat = { completions: { create: generate } };
  },
}));

afterEach(() => {
  vi.unstubAllEnvs();
  generate.mockReset();
});

for (const tutor of availableTutors) {
  for (const scenario of scenarios(tutor.slug)) {
    it(tutor.slug + ' / ' + scenario.id + ' — preserva personagem e turnos', async () => {
      vi.stubEnv('GROQ_API_KEY', 'test-only');
      generate.mockResolvedValue([{ choices: [{ delta: { content: 'resposta do provedor' } }] }]);
      const messages = scenario.messages;
      const response = await answerChat({ tutorSlug: tutor.slug, mode: 'explain', messages },
        tutor.slug, new AbortController().signal);
      expect(await response.text()).toBe('resposta do provedor');
      const sent = generate.mock.calls[0][0].messages;
      expect(sent[0].content).toContain(tutor.systemPrompt);
      expect(sent.slice(1)).toEqual(messages);
    });
  }
}

it('retoma 15 mensagens após persistência sem enviar o dado que saiu da janela', () => {
  const explain = Array.from({ length: 17 }, (_, index) => ({
    role: index % 2 ? 'assistant' as const : 'user' as const,
    content: index === 0 ? 'Meu número é 731.' : 'Turno ' + index,
  }));
  const saved = compactHistory({ explain, quiz: [], mode: 'explain' });
  const restored = JSON.parse(JSON.stringify(saved));
  expect(chatWindow(restored.explain)).toEqual(explain.slice(2));
  expect(chatWindow(explain.slice(2))).toHaveLength(15);
  expect(restored.explain).toEqual(explain);
});

it('remove pares antigos se a serialização exceder o limite da API', () => {
  const turns = Array.from({ length: 7 }, () => [
    { role: 'user' as const, content: 'E depois?' },
    { role: 'assistant' as const, content: 'ç'.repeat(8000) },
  ]).flat();
  const messages = [...turns, { role: 'user' as const, content: 'sim' }];
  const sent = chatWindow(messages);
  expect(sent).toEqual(messages.slice(-7));
  expect(sent[0].role).toBe('user');
});

it('mantém a última pergunta e sinaliza o limite ao modelo sem ultrapassar 15 turnos', async () => {
  vi.stubEnv('GROQ_API_KEY', 'test-only');
  generate.mockResolvedValue([{ choices: [{ delta: { content: 'texto' } }] }]);
  const messages = Array.from({ length: 17 }, (_, index) => ({
    role: index % 2 ? 'assistant' : 'user',
    content: 'Mensagem ' + index,
  }));
  const request = (turns: typeof messages) => answerChat({
    tutorSlug: 'matematica', mode: 'explain', messages: turns,
  }, 'janela', new AbortController().signal);
  expect((await request(messages)).status).toBe(400);
  expect((await request(messages.slice(-15))).status).toBe(200);
  const sent = generate.mock.calls[0][0].messages;
  expect(sent.slice(1, -1)).toEqual(messages.slice(-15));
  expect(sent.at(-1)).toMatchObject({ role: 'system', content: expect.stringContaining('limite de contexto') });
});
