import Groq from 'groq-sdk';
import { triangleQuiz } from '@/lib/triangle-quiz';
import { scientists } from '@/app/data/scientists';
import { instructions, isMessage } from '@/data/scientists';
import { availableTutors } from '@/data/study-topics';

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
export async function POST(req: Request) {
  const ip = req.headers.get('x-vercel-forwarded-for') ?? req.headers.get('x-forwarded-for')?.split(',')[0] ?? 'local';
  if (!allow(ip)) return fail('Muitas mensagens. Aguarde um minuto e tente novamente.', 429);
  if (Number(req.headers.get('content-length')) > 64000) return fail('Conversa muito longa.', 413);
  const body = await req.json().catch(() => null);
  const tutor = availableTutors.find(t => t.slug === (body?.tutorSlug ?? body?.scientistSlug));
  const mode = body?.mode;
  const messages: unknown = body?.messages;
  if (!tutor || (mode !== 'explain' && mode !== 'quiz') || !Array.isArray(messages) || messages.length > 15 ||
      !messages.every(isMessage) || messages.at(-1)?.role !== 'user' ||
      messages.some((m,i) => m.role !== (i % 2 ? 'assistant' : 'user'))) return fail('Envie uma mensagem válida de até 500 caracteres.', 400);
  if (!process.env.GROQ_API_KEY) return fail('O chat aguarda a configuração da chave Groq.', 503);
  if (mode === 'quiz' && tutor.subject === 'Matemática') {
    const answer = triangleQuiz(messages);
    if (answer) return new Response(answer, { headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' } });
  }

  try {
    const biography = scientists.find(s => s.id === tutor.slug);
    const historicalContext = biography && JSON.stringify({
      biography: biography.biography, contributions: biography.contributions,
      timeline: biography.timeline, context: biography.historicalContext,
      obstacles: biography.obstacles, sources: biography.sources
    });
    const client = new Groq({ apiKey: process.env.GROQ_API_KEY, timeout: 45000, maxRetries: 0 });
    const stream = await client.chat.completions.create({
      model: 'openai/gpt-oss-20b', stream: true, reasoning_effort: 'low',
      max_completion_tokens: 1200, messages: [
        { role: 'system', content: [tutor.systemPrompt, instructions[mode as keyof typeof instructions],
          historicalContext
            ? 'Você interpreta uma simulação educativa, e deve dizer isso quando perguntado. Nunca afirme ser a pessoa real ou estar viva. A base histórica abaixo é o limite das afirmações biográficas: cite as fontes fornecidas com links Markdown quando usar esses fatos. Se faltar registro, admita isso. Diferencie analogias e reconstruções didáticas de acontecimentos reais. Para conceitos científicos gerais, explique sem atribuir opiniões modernas à pessoa histórica. Base histórica: ' + historicalContext
            : 'Identifique-se como tutor de IA se perguntarem. Adapte a explicação ao nível do estudante. Quando estiver em dúvida sobre um fato, diga isso e não invente fontes.',
          mode === 'quiz' ? 'Escolha um único critério no enunciado. Por exemplo, para classificar triângulos, especifique quanto aos lados ou quanto aos ângulos. Antes de enviar, confira em silêncio cada alternativa: exatamente uma deve satisfazer o enunciado. Reescreva a questão se houver respostas equivalentes ou mais de uma defensável. Se detectar ambiguidade numa questão enviada, aceite qualquer alternativa correta e explique o motivo.' : '',
          mode === 'quiz' ? 'Em quizzes de classificação de triângulos, use medidas concretas. Para lados (5, 5, 6), pergunte quantos pares de lados têm a mesma medida: 0, 1, 2 ou 3. Para ângulos (30°, 60°, 90°), ofereça somente classes angulares. Para lados (3, 4, 5), pergunte quantas medidas de lado distintas existem. Evite opções que sejam subconjuntos de outras, como equilátero e isósceles.' : '',
          'Use Markdown e $...$ para fórmulas, sem emojis. Não solicite dados pessoais nem incentive dependência emocional. Mantenha a conversa educativa e segura. Oriente somente no nível conceitual sobre temas perigosos.'].filter(Boolean).join('\n') },
        ...messages
      ]
    }, { signal: req.signal });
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
