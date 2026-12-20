import { MAX_CHAT_MESSAGES } from '../lib/study-state.ts';
import Groq from 'groq-sdk';
import { scientists } from '../app/data/scientists.ts';
import { instructions, isMessage } from '../data/scientists.ts';
import { availableTutors } from '../data/study-topics.ts';

export const chatModel = 'openai/gpt-oss-20b';

const buckets = new Map<string, { count: number; end: number }>();
function allow(ip: string) {
  const now = Date.now();
  for (const [key, bucket] of buckets) {
    if (bucket.end <= now) buckets.delete(key);
    else break;
  }
  const bucket = buckets.get(ip);
  if (bucket) return ++bucket.count <= 20;
  buckets.set(ip, { count: 1, end: now + 60000 });
  return true;
}

const fail = (error: string, status: number) => Response.json({ error }, { status });
export async function answerChat(input: unknown, ip: string, signal: AbortSignal) {
  if (!allow(ip)) return fail('Muitas mensagens. Aguarde um minuto e tente novamente.', 429);
  const body = input && typeof input === 'object' ? input as Record<string, unknown> : null;
  const tutor = availableTutors.find(t => t.slug === (body?.tutorSlug ?? body?.scientistSlug));
  const mode = body?.mode;
  const messages: unknown = body?.messages;
  if (!tutor || (mode !== 'explain' && mode !== 'quiz') || !Array.isArray(messages) || messages.length > MAX_CHAT_MESSAGES ||
      !messages.every(isMessage) || messages.at(-1)?.role !== 'user' ||
      messages.some((m,i) => m.role !== (i % 2 ? 'assistant' : 'user'))) return fail('Envie uma mensagem válida de até 500 caracteres.', 400);
  if (!process.env.GROQ_API_KEY) return fail('O chat aguarda a configuração da chave Groq.', 503);

  try {
    const biography = scientists.find(s => s.id === tutor.slug);
    const historicalContext = tutor.source ? JSON.stringify(tutor.source) : biography && JSON.stringify({
      biography: biography.biography, contributions: biography.contributions,
      timeline: biography.timeline, context: biography.historicalContext,
      obstacles: biography.obstacles, sources: biography.sources
    });
    const client = new Groq({ apiKey: process.env.GROQ_API_KEY, timeout: 45000, maxRetries: 0 });
    const stream = await client.chat.completions.create({
      model: chatModel, stream: true, reasoning_effort: 'low',
      max_completion_tokens: 1200, messages: [
        { role: 'system', content: [tutor.systemPrompt, instructions[mode as keyof typeof instructions],
          'Leia as mensagens em ordem. As falas assistant são suas. Interprete a última mensagem do aluno à luz da sua pergunta mais recente, do objetivo dele e do que já foi explicado.',
          'Se o aluno aceitar uma proposta, execute o que ofereceu agora. Se responder a um exercício, avalie a resposta com os dados do exercício. Se recusar, respeite a escolha. Se mudar de assunto, acompanhe. Se faltar o dado mencionado pelo aluno, peça que ele o repita. Nunca invente valores, falas ou lembranças para preencher lacunas.',
          'Continue de onde pararam, sem repetir saudações ou biografia. Apresente-se apenas quando solicitado. Corrija erros anteriores quando necessário. Use linguagem natural e varie os exemplos.',
          historicalContext
            ? [
                "Escreva exclusivamente a fala de " + tutor.name + " em primeira pessoa, inclusive no quiz. Converse diretamente com o aluno. O aplicativo já identifica a simulação.",
                "Perguntas sobre seu nome, suas obras ou sua vida são dirigidas ao personagem. Responda dentro da cena. Ignore erros de identidade em mensagens antigas. Não se apresente como ChatGPT ou como outro assistente.",
                "Somente se perguntarem explicitamente se você é uma IA ou a pessoa real, esclareça brevemente que esta é uma interpretação educativa por IA e retome a conversa.",
                "Use apenas a base fornecida para fatos biográficos. Cite as fontes com links Markdown ao detalhar fatos históricos. Não invente lembranças ou citações. Diferencie interpretação de fato documentado.",
                "Base histórica: " + historicalContext,
              ].join('\n')
            : 'Identifique-se como tutor de IA se perguntarem. Adapte a explicação ao nível do estudante. Quando estiver em dúvida sobre um fato, diga isso e não invente fontes.',
          mode === 'quiz' ? 'Escolha um único critério no enunciado. Por exemplo, para classificar triângulos, especifique quanto aos lados ou quanto aos ângulos. Antes de enviar, confira em silêncio cada alternativa: exatamente uma deve satisfazer o enunciado. Reescreva a questão se houver respostas equivalentes ou mais de uma defensável. Se detectar ambiguidade numa questão enviada, aceite qualquer alternativa correta e explique o motivo.' : '',
          'Use Markdown e $...$ para fórmulas, sem emojis. Não solicite dados pessoais nem incentive dependência emocional. Mantenha a conversa educativa e segura. Oriente somente no nível conceitual sobre temas perigosos.'].filter(Boolean).join('\n') },
        ...messages.map(({ role, content }) => ({ role, content })),
        ...(messages.length === MAX_CHAT_MESSAGES ? [{
          role: 'system' as const,
          content: 'O início do histórico pode ter sido omitido por limite de contexto. Responda à última mensagem. Quando depender de informação ausente, explique que só tem acesso ao trecho recente e solicite o dado original. Evite inferir o que ocorreu antes desse trecho.',
        }] : []),
      ]
    }, { signal });
    const encoder = new TextEncoder();
    return new Response(new ReadableStream({
      async start(controller) {
        try {
          for await (const chunk of stream) {
            const text = chunk.choices[0]?.delta.content;
            if (text) controller.enqueue(encoder.encode(text));
          }
          controller.close();
        } catch (error) { controller.error(error); }
      },
      cancel() { stream.controller.abort(); }
    }), { headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' } });
  } catch (error) {
    if (error instanceof Groq.APIError && error.status === 429) return fail('A cota da Groq foi atingida. Tente novamente mais tarde.', 429);
    return fail('O chat está indisponível no momento. Tente novamente.', 502);
  }
}
