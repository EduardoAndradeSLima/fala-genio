import { createDatabase, type CollectionDefinition } from '@duraxis/core';
import { AsyncDiskStorageDriver } from '@duraxis/storage-disk';
import type { StudyDocument } from '../lib/study-state.ts';

const sessions = 'study_sessions';
const documents = 'study_documents';
const schema: CollectionDefinition[] = [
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

  return {
    close: () => database.close(),
    async hasSession(id: string) {
      return !!await database.getDocument(sessions, id);
    },
    async createSession(id: string) {
      await database.transaction(tx => tx.insertDocument(sessions, { id }));
    },
    async load(session: string, slot: string) {
      return database.transaction(async tx => {
        if (!await tx.getDocument(sessions, session)) return undefined;
        return fromRecord(await tx.getDocument(documents, documentId(session, slot)));
      });
    },
    async save(session: string, slot: string, incoming: StudyDocument<unknown>) {
      return database.transaction(async tx => {
        if (!await tx.getDocument(sessions, session)) return undefined;
        const id = documentId(session, slot);
        const existing = fromRecord(await tx.getDocument(documents, id));
        if (existing && existing.version >= incoming.version) return existing;
        await tx.upsertDocument(documents, { ...incoming, id });
        return incoming;
      });
    },
    async remove(session: string, slots: readonly string[]) {
      await database.transaction(async tx => {
        if (!await tx.getDocument(sessions, session)) return;
        for (const slot of slots) {
          const id = documentId(session, slot);
          if (await tx.getDocument(documents, id)) await tx.deleteDocument(documents, id);
        }
        await tx.deleteDocument(sessions, session);
      });
    },
  };
}

function fromRecord(record: Record<string, unknown> | null): StudyDocument<unknown> | null {
  return record && typeof record.version === 'number' ? { version: record.version, value: record.value } : null;
}
