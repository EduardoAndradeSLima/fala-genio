import type { Message } from '@/data/scientists';

const questions = [
  { text: 'Um triângulo tem lados de 5, 5 e 6 cm. Quantos pares de lados têm a mesma medida?', options: ['Nenhum par', 'Um par', 'Dois pares', 'Três pares'], key: 'B', why: 'Os dois lados de 5 cm formam o único par de mesma medida.' },
  { text: 'Um triângulo tem ângulos de 30°, 60° e 90°. Qual é sua classificação quanto aos ângulos?', options: ['Acutângulo', 'Obtusângulo', 'Retângulo', 'Esses ângulos não formam um triângulo'], key: 'C', why: 'O ângulo de 90° caracteriza um triângulo retângulo.' },
  { text: 'Quantas medidas distintas de lado existem em um triângulo de lados 3, 4 e 5 cm?', options: ['Três', 'Duas', 'Uma', 'Quatro'], key: 'A', why: 'Cada um dos três lados tem um comprimento diferente.' },
] as const;

function question(index: number) {
  const item = questions[index];
  return '**Pergunta ' + (index + 1) + '/3**\n\n' + item.text + '\n\n' +
    item.options.map((option, i) => 'ABCD'[i] + ') ' + option).join('\n') + '\n\nResponda com A, B, C ou D.';
}

export function triangleQuiz(messages: Message[]): string | null {
  if (!/tri[aâ]ngulos?/i.test(messages[0].content) || !/classifica|quanto aos|tipos de/i.test(messages[0].content)) return null;
  if (messages.length === 1) return question(0);
  if (messages[1].content !== question(0)) return null; // Conversas anteriores continuam com a mesma tutora.
  let points = 0;
  let index = 0;
  let reply = '';
  for (const message of messages.slice(2)) {
    if (message.role !== 'user') continue;
    if (index === questions.length) return null;
    const item = questions[index];
    const letter = /^(?:alternativa\s+)?([abcd])(?:[).!\s]|$)/i.exec(message.content.trim())?.[1].toUpperCase();
    const selected = letter ?? 'ABCD'[item.options.findIndex(o => o.toLocaleLowerCase('pt-BR') === message.content.trim().toLocaleLowerCase('pt-BR'))];
    if (!selected) {
      reply = 'Escolha uma alternativa para eu corrigir sua resposta.\n\n' + question(index);
      continue;
    }
    const correct = selected === item.key;
    if (correct) points++;
    index++;
    reply = (correct ? 'Você acertou! ' : 'A alternativa correta é ' + item.key + '. ') + item.why + '\n\n';
    reply += index === questions.length
      ? '**Placar final: ' + points + '/3.** Para classificar um triângulo, observe se a pergunta pede lados ou ângulos.'
      : '**Placar: ' + points + '/3.**\n\n' + question(index);
  }
  return reply;
}
