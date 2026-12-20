import { createHash } from 'node:crypto';
import { verifiedScore, type Standing } from './score.ts';
import { DEFAULT_PROGRESS, type UserProgress } from '../lib/progress.ts';
import { TransactionConflictError, createDatabase, type CollectionDefinition } from '@duraxis/core';
import { AsyncDiskStorageDriver } from '@duraxis/storage-disk';
import type { StudyDocument } from '../lib/study-state.ts';

const sessions = 'study_sessions';
const documents = 'study_documents';
const scores = 'study_scores';
const schema: CollectionDefinition[] = [
  { name: scores, fields: { id: { type: 'string', primary: true }, value: { type: 'json', required: true } }, indexes: [] },
  { name: sessions, fields: { id: { type: 'string', primary: true } }, indexes: [] },
  {
    name: documents,
    fields: {
      id: { type: 'string', primary: true },
      version: { type: 'number', integer: true, required: true },
      value: { type: 'json', required: true },
    },
    indexes: [],
  },
];
const documentId = (session: string, slot: string) => `${session}:${slot}`;

export async function openStudyRepository(directory: string) {
  const storage = await AsyncDiskStorageDriver.open({ directory });
  const database = await createDatabase({
    driver: storage,
    closeStorage: true,
    database: { resources: { maxDocumentBytes: 256 * 1024 } },
  }).catch(async error => {
    await storage.close();
    throw error;
  });
  try {
    const existing = await database.getCollectionDefinitions();
    const missing = schema.filter(collection => !existing.some(item => item.name === collection.name));
    if (missing.length) await database.defineCollections(missing);
  } catch (error) {
    await database.close();
    throw error;
  }

  type Transaction = Parameters<Parameters<typeof database.transaction>[0]>[0];
  async function transact<T>(operation: (tx: Transaction) => Promise<T>): Promise<T> {
    for (let attempt = 0; ; attempt++) {
      try {
        return await database.transaction(operation);
      } catch (error) {
        if (!(error instanceof TransactionConflictError) || attempt >= 3) throw error;
      }
    }
  }

  return {
    close: () => database.close(),
    async hasSession(id: string) {
      return !!await database.getDocument(sessions, id);
    },
    async createSession(id: string) {
      await database.transaction(tx => tx.insertDocument(sessions, { id }));
    },
    async load(session: string, slot: string) {
      return transact(async tx => {
        if (!await tx.getDocument(sessions, session)) return undefined;
        return fromRecord(await tx.getDocument(documents, documentId(session, slot)));
      });
    },
    async save(session: string, slot: string, incoming: StudyDocument<unknown>) {
      return transact(async tx => {
        if (!await tx.getDocument(sessions, session)) return undefined;
        const id = documentId(session, slot);
        const existing = fromRecord(await tx.getDocument(documents, id));
        if (existing && existing.version >= incoming.version) return existing;
        if (slot === 'progress') {
          const old = await tx.getDocument(scores, session);
          const score = verifiedScore(old?.value as Standing | undefined, incoming.value as UserProgress, new Date());
          await tx.upsertDocument(scores, { id: session, value: score });
        }
        await tx.upsertDocument(documents, { ...incoming, id });
        return incoming;
      });
    },
    async ranking(session: string, joined?: boolean) {
      return transact(async tx => {
        if (!await tx.getDocument(sessions, session)) return undefined;
        const now = new Date();
        const current = await tx.getDocument(scores, session);
        const mine = verifiedScore(current?.value as Standing | undefined, DEFAULT_PROGRESS, now);
        if (joined !== undefined) {
          mine.joined = joined;
          await tx.upsertDocument(scores, { id: session, value: mine });
        }
        const rows = [];
        for await (const row of tx.scanCollection(scores)) {
          const own = row.id === session;
          const score = own ? mine : row.document.value as Standing;
          if (!score.joined || score.week !== mine.week || !score.points) continue;
          const alias = createHash('sha256').update(mine.week + ':' + row.id).digest('hex').slice(0, 8);
          rows.push({ alias: 'Estudante ' + alias, points: score.points, own });
        }
        rows.sort((a, b) => b.points - a.points || a.alias.localeCompare(b.alias));
        const ranked = rows.map((row, i) => ({ ...row, place: i + 1 }));
        return { joined: mine.joined, points: mine.points, week: mine.week, rows: ranked.filter(row => row.place <= 10 || row.own) };
      });
    },
    async remove(session: string, slots: readonly string[]) {
      await transact(async tx => {
        if (!await tx.getDocument(sessions, session)) return;
        for (const slot of slots) {
          const id = documentId(session, slot);
          if (await tx.getDocument(documents, id)) await tx.deleteDocument(documents, id);
        }
        if (await tx.getDocument(scores, session)) await tx.deleteDocument(scores, session);
        await tx.deleteDocument(sessions, session);
      });
    },
  };
}

function fromRecord(record: Record<string, unknown> | null): StudyDocument<unknown> | null {
  return record && typeof record.version === 'number' ? { version: record.version, value: record.value } : null;
}
