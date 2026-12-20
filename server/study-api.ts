import { createHash, randomBytes, timingSafeEqual } from 'node:crypto';
import { Readable } from 'node:stream';
import { pipeline } from 'node:stream/promises';
import { App, type FrameworkRequest, type FrameworkResponse } from 'votrix';
import { availableTutors } from '../data/study-topics.ts';
import { MAX_STUDY_BYTES, compactHistory, isHistory, isProgress, readStudyDocument } from '../lib/study-state.ts';
import { answerChat } from './chat.ts';
import { openStudyRepository } from './study-repository.ts';

const cookieName = 'fg_study';
const progressSlot = 'progress';
const historySlot = (slug: string) => `history_${slug}`;
const tutorSlugs = new Set(availableTutors.map(tutor => tutor.slug));
const slots = [progressSlot, ...[...tutorSlugs].map(historySlot)];
const maxVersion = () => (Date.now() + 24 * 60 * 60 * 1000) * 1000;

class RequestError extends Error {
  readonly status: number;

  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

async function readJson(request: FrameworkRequest, limit: number): Promise<unknown> {
  if (Number(request.headers['content-length']) > limit) {
    request.resume();
    throw new RequestError(413, 'Conteúdo acima do limite.');
  }
  const mediaType = request.headers['content-type']?.split(';')[0].trim().toLowerCase();
  if (mediaType !== 'application/json') {
    request.resume();
    throw new RequestError(415, 'Envie um corpo JSON.');
  }
  const chunks: Buffer[] = [];
  let bytes = 0;
  for await (const chunk of request.iterator({ destroyOnReturn: false })) {
    bytes += chunk.length;
    if (bytes > limit) {
      request.resume();
      throw new RequestError(413, 'Conteúdo acima do limite.');
    }
    chunks.push(chunk);
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch {
    throw new RequestError(400, 'JSON inválido.');
  }
}

function json(response: FrameworkResponse, status: number, value: unknown) {
  response.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  response.end(JSON.stringify(value));
}

function sessionId(request: FrameworkRequest) {
  const token = request.headers.cookie?.split(';').map(part => part.trim())
    .find(part => part.startsWith(`${cookieName}=`))?.slice(cookieName.length + 1);
  return token && /^[a-f0-9]{64}$/.test(token) ? hashToken(token) : undefined;
}

function hashToken(token: string) {
  return createHash('sha256').update(token).digest('hex');
}

function sessionCookie(response: FrameworkResponse, request: FrameworkRequest, token: string, maxAge: number) {
  const secure = request.headers['x-fala-secure'] === '1' ? '; Secure' : '';
  response.setHeader('Set-Cookie', `${cookieName}=${token}; HttpOnly; SameSite=Strict; Path=/; Max-Age=${maxAge}${secure}`);
}

function requireSession(request: FrameworkRequest) {
  const session = sessionId(request);
  if (!session) throw new RequestError(401, 'Abra uma sessão de estudo.');
  return session;
}

function isAuthorized(request: FrameworkRequest, secret: string) {
  const header = request.headers['x-fala-api-secret'];
  if (typeof header !== 'string') return false;
  const supplied = Buffer.from(header);
  const expected = Buffer.from(secret);
  return supplied.length === expected.length && timingSafeEqual(supplied, expected);
}

export async function createStudyApi({ directory, secret }: { directory: string; secret?: string }) {
  const repository = await openStudyRepository(directory);
  const app = new App({ enableBodyParser: false });
  type Route = (req: FrameworkRequest, res: FrameworkResponse) => Promise<void>;
  const handle = (route: Route): Route => async (req, res) => {
    if (secret && !isAuthorized(req, secret)) {
      req.resume();
      json(res, 401, { error: 'API privada.' });
      return;
    }
    try {
      res.setHeader('Cache-Control', 'no-store');
      await route(req, res);
    } catch (error) {
      if (res.destroyed || res.writableEnded) return;
      if (res.headersSent) { res.destroy(); return; }
      if (error instanceof RequestError) {
        json(res, error.status, { error: error.message });
      } else {
        console.error('Falha na API de estudo:', error instanceof Error ? error.name : 'erro desconhecido');
        json(res, 503, { error: 'O serviço de estudo está indisponível. Tente novamente.' });
      }
    }
  };

  app.get('/health', handle(async (_req, res) => json(res, 200, { status: 'ok' })));
  app.get('/api/study/session', handle(async (req, res) => {
    const current = sessionId(req);
    if (!current || !await repository.hasSession(current)) {
      const token = randomBytes(32).toString('hex');
      await repository.createSession(hashToken(token));
      sessionCookie(res, req, token, 60 * 60 * 24 * 365);
    }
    res.writeHead(204).end();
  }));
  app.delete('/api/study/session', handle(async (req, res) => {
    const current = sessionId(req);
    if (current) await repository.remove(current, slots);
    sessionCookie(res, req, '', 0);
    res.writeHead(204).end();
  }));

  async function ranking(req: FrameworkRequest, res: FrameworkResponse, joined?: boolean) {
    const result = await repository.ranking(requireSession(req), joined);
    if (!result) throw new RequestError(401, 'Sessão expirada.');
    json(res, 200, result);
  }
  app.get('/api/study/ranking', handle((req, res) => ranking(req, res)));
  app.put('/api/study/ranking', handle(async (req, res) => {
    const input = await readJson(req, 1024);
    if (!input || typeof input !== 'object' || !('joined' in input) || typeof input.joined !== 'boolean') {
      throw new RequestError(400, 'Informe a opção de participação.');
    }
    await ranking(req, res, input.joined);
  }));

  function studyRoutes<T>(
    path: string, slotFor: (req: FrameworkRequest) => string,
    valid: (value: unknown) => value is T, prepare: (value: T) => T = value => value,
  ) {
    app.get(path, handle(async (req, res) => {
      const document = await repository.load(requireSession(req), slotFor(req));
      if (document === undefined) throw new RequestError(401, 'A sessão de estudo expirou.');
      json(res, 200, document);
    }));
    app.put(path, handle(async (req, res) => {
      const session = requireSession(req);
      const slot = slotFor(req);
      const input = readStudyDocument(await readJson(req, MAX_STUDY_BYTES), valid);
      if (!input || input.version > maxVersion()) throw new RequestError(400, 'Dados de estudo inválidos.');
      const saved = await repository.save(session, slot, { ...input, value: prepare(input.value) });
      if (saved === undefined) throw new RequestError(401, 'A sessão de estudo expirou.');
      json(res, 200, saved);
    }));
  }
  studyRoutes('/api/study/progress', () => progressSlot, isProgress);
  studyRoutes('/api/study/history/:slug', req => {
    if (!tutorSlugs.has(req.params.slug)) throw new RequestError(404, 'Matéria não encontrada.');
    return historySlot(req.params.slug);
  }, isHistory, compactHistory);

  app.post('/api/chat', handle(async (req, res) => {
    const body = await readJson(req, 64_000);
    const controller = new AbortController();
    const abort = () => controller.abort();
    res.once('close', abort);
    try {
      const forwarded = secret && req.headers['x-fala-client-ip'];
      const ip = typeof forwarded === 'string' ? forwarded : req.socket.remoteAddress ?? 'local';
      const answer = await answerChat(body, ip, controller.signal);
      res.writeHead(answer.status, Object.fromEntries(answer.headers));
      if (answer.body) {
        const stream = Readable.fromWeb(answer.body as import('node:stream/web').ReadableStream<Uint8Array>);
        await pipeline(stream, res, { signal: controller.signal });
      } else {
        res.end();
      }
    } finally {
      res.off('close', abort);
    }
  }));

  return {
    listen: (port: number, host = '127.0.0.1') => app.listen(port, host),
    async close() {
      try { await app.close(); }
      finally { await repository.close(); }
    },
  };
}
