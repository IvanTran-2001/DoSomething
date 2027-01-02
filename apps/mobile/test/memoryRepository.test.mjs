import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { test } from 'node:test';
import { createMemoryRepository } from '../src/features/memory/memoryRepository.ts';

const now = () => new Date('2026-01-01T00:00:00Z');

// Run the mobile repository's SQL against real SQLite without loading Expo.
function adapter(db) {
  return {
    execAsync: async sql => db.exec(sql),
    runAsync: async (sql, ...params) => ({
      lastInsertRowId: db.prepare(sql).run(...params).lastInsertRowid,
    }),
    getAllAsync: async sql => db.prepare(sql).all().map(row => ({ ...row })),
  };
}

test('reopening a file restores exact notes and continues numeric capture order', async t => {
  const dir = mkdtempSync(join(tmpdir(), 'dosomething-'));
  const file = join(dir, 'test.db');
  let db = new DatabaseSync(file);
  t.after(() => {
    if (db.isOpen) db.close();
    rmSync(dir, { recursive: true });
  });
  const first = await createMemoryRepository(adapter(db), now);
  assert.deepEqual(await first.list(), []);
  const text = "  Painter's workshop 🎨\nhttps://example.org/?a=1  ";
  const saved = [await first.capture(text)];
  for (let i = 0; i < 10; i++) saved.push(await first.capture('Try pottery'));
  db.close();

  db = new DatabaseSync(file);
  const reopened = await createMemoryRepository(adapter(db), now);
  assert.deepEqual(await reopened.list(), [...saved].reverse());
  const last = await reopened.capture(text);
  assert.equal(last.text, text);
  assert.equal(last.capturedAt, now().toISOString());
  assert.equal(new Set([...saved, last].map(row => row.id)).size, 12);
  assert.deepEqual(await reopened.list(), [last, ...saved.reverse()]);
});

test('blank input and failed writes leave the original list intact', async t => {
  const db = new DatabaseSync(':memory:');
  t.after(() => db.close());
  const repo = await createMemoryRepository(adapter(db), now);
  const saved = await repo.capture('Visit a garden');
  await assert.rejects(repo.capture(' \t'), /blank/);
  db.exec('PRAGMA query_only = ON');
  await assert.rejects(repo.capture('See the stars'), /readonly/);
  assert.deepEqual(await repo.list(), [saved]);
});
