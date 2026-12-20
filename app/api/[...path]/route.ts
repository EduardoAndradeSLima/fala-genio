function unavailable() {
  return Response.json({ error: 'A API de estudo está indisponível no momento.' }, {
    status: 503, headers: { 'Cache-Control': 'no-store' },
  });
}

async function proxy(request: Request) {
  const url = new URL(request.url);
  const allowed = {
    GET: /^\/api\/study\/(session|progress|ranking|history\/[a-z0-9-]+)$/,
    PUT: /^\/api\/study\/(progress|ranking|history\/[a-z0-9-]+)$/,
    POST: /^\/api\/chat$/,
    DELETE: /^\/api\/study\/session$/,
  }[request.method];
  if (!allowed?.test(url.pathname)) return new Response(null, { status: 404 });
  if (request.headers.get('sec-fetch-site') === 'cross-site') return new Response(null, { status: 403 });

  try {
    const upstream = new URL(process.env.FALA_GENIO_API_URL || `http://127.0.0.1:${process.env.FALA_GENIO_API_PORT ?? 3101}`);
    const local = ['127.0.0.1', 'localhost', '[::1]'].includes(upstream.hostname);
    const secret = process.env.FALA_GENIO_API_SECRET;
    if (!local && (upstream.protocol !== 'https:' || !secret || secret.length < 32)) return unavailable();
    const target = new URL(url.pathname, upstream);
    const headers = new Headers();
    const contentType = request.headers.get('content-type');
    const contentLength = request.headers.get('content-length');
    const session = request.headers.get('cookie')?.match(/(?:^|;\s*)(fg_study=[a-f0-9]{64})(?:;|$)/);
    if (session) headers.set('Cookie', session[1]);
    if (contentType) headers.set('Content-Type', contentType);
    if (contentLength && request.body) headers.set('Content-Length', contentLength);
    if (secret) headers.set('x-fala-api-secret', secret);
    if (url.protocol === 'https:' || request.headers.get('x-forwarded-proto') === 'https') headers.set('x-fala-secure', '1');
    const ip = process.env.VERCEL === '1' ? request.headers.get('x-vercel-forwarded-for') : null;
    if (ip) headers.set('x-fala-client-ip', ip.split(',')[0].trim());

    const options: RequestInit & { duplex?: 'half' } = {
      method: request.method, headers, redirect: 'error', cache: 'no-store',
      signal: AbortSignal.any([request.signal, AbortSignal.timeout(65_000)]),
    };
    if (request.body) {
      options.body = request.body;
      options.duplex = 'half';
    }
    const response = await fetch(target, options);
    const responseHeaders = new Headers({ 'Cache-Control': 'no-store' });
    const type = response.headers.get('content-type');
    const cookie = response.headers.get('set-cookie');
    if (type) responseHeaders.set('Content-Type', type);
    if (cookie?.startsWith('fg_study=')) responseHeaders.set('Set-Cookie', cookie);
    return new Response(response.body, { status: response.status, headers: responseHeaders });
  } catch {
    return unavailable();
  }
}

export { proxy as DELETE, proxy as GET, proxy as POST, proxy as PUT };
