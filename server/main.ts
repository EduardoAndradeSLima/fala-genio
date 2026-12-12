import { createStudyApi } from './study-api.ts';

const host = process.env.FALA_GENIO_API_HOST ?? '127.0.0.1';
const port = Number(process.env.FALA_GENIO_API_PORT ?? 3101);
const directory = process.env.DURAXIS_DATA_DIR ?? '.study-data';
const secret = process.env.FALA_GENIO_API_SECRET || undefined;

if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('FALA_GENIO_API_PORT inválida.');
if ((host !== '127.0.0.1' && host !== '::1' || secret) && (!secret || secret.length < 32)) {
  throw new Error('Defina FALA_GENIO_API_SECRET com ao menos 32 caracteres.');
}

const api = await createStudyApi({ directory, secret });
try {
  const server = await api.listen(port, host);
  server.requestTimeout = 20_000;
  server.headersTimeout = 15_000;
  console.log(`API Fala, Gênio (Votrix) em ${host}:${port}`);
} catch (error) {
  await api.close();
  throw error;
}

async function stop() {
  try { await api.close(); }
  catch { process.exitCode = 1; }
}
process.once('SIGINT', () => void stop());
process.once('SIGTERM', () => void stop());
