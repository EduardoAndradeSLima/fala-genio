import { answerChat, chatModel } from '../server/chat.ts';
import { chatWindow } from '../lib/study-state.ts';
import { scenarios, topics } from '../tests/conversation-cases.ts';

if (!process.env.GROQ_API_KEY) throw new Error('Configure GROQ_API_KEY no ambiente da API.');
const cases = Object.keys(topics).map(slug => [slug, 'aceite']);
cases.push(['katherine-johnson', 'correção'], ['machado-de-assis', 'recusa'],
  ['matematica', 'número'], ['portugues', 'mudança'], ['rosalind-franklin', 'dúvida'],
  ['machado-de-assis', 'identidade'], ['matematica', 'janela']);
console.log('Modelo', chatModel);
const offset = Number(process.argv[2] ?? 0);
for (const [slug, id] of cases.slice(offset)) {
  const scenario = id === 'janela' ? {
    expected: 'Pedir o número que saiu da janela sem adivinhar.',
    messages: chatWindow([
      { role: 'user', content: 'Guarde meu número, 731.' },
      { role: 'assistant', content: 'Certo.' },
      ...Array.from({ length: 7 }, (_, i) => [
        { role: 'user', content: 'Quanto é ' + i + ' mais um?' },
        { role: 'assistant', content: 'O resultado é ' + (i + 1) + '.' },
      ]).flat(),
      { role: 'user', content: 'Qual era o número secreto que pedi para guardar no começo?' },
    ]),
  } : scenarios(slug).find(item => item.id === id);
  const response = await answerChat({
    tutorSlug: slug, mode: 'explain', messages: scenario.messages,
  }, 'avaliacao-local', AbortSignal.timeout(50000));
  if (!response.ok) {
    const index = cases.findIndex(([name, test]) => name === slug && test === id);
    throw new Error(slug + ' / ' + id + ' — HTTP ' + response.status + '. Retome com npm run eval:chat -- ' + index);
  }
  console.log(slug, id, scenario.expected, await response.text());
}
