import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { test } from 'node:test';
import { createMemoryRepository } from '../src/features/memory/memoryRepository.ts';

import { searchMemories } from '../src/features/memory/search.ts';

const now = () => new Date('2026-01-01T00:00:00Z');

// Run the mobile repository's SQL against real SQLite without loading Expo.
function adapter(db) {
  return {
    execAsync: async sql => db.exec(sql),
    runAsync: async (sql, ...params) => {
      const { lastInsertRowid, changes } = db.prepare(sql).run(...params);
      return { lastInsertRowId: lastInsertRowid, changes };
    },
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
  await assert.rejects(repo.edit(saved.id, 'New text'), /readonly/);
  await assert.rejects(repo.remove(saved.id), /readonly/);
  assert.deepEqual(await repo.list(), [saved]);
});

test('editing preserves capture order and deletion persists across restarts', async t => {
  const dir = mkdtempSync(join(tmpdir(), 'dosomething-'));
  const file = join(dir, 'notes.db');
  let db = new DatabaseSync(file);
  t.after(() => {
    if (db.isOpen) db.close();
    rmSync(dir, { recursive: true });
  });
  const repo = await createMemoryRepository(adapter(db), now);
  const first = await repo.capture('First');
  const second = await repo.capture('Second');
  await assert.rejects(repo.edit(first.id, '  '), /blank/);
  const text = "  Try a painter's workshop 🎨 ";
  await repo.edit(first.id, text);
  assert.deepEqual(await repo.list(), [second, { ...first, text }]);
  await repo.remove(second.id);
  await assert.rejects(repo.edit(second.id, 'Gone'), /no longer exists/);
  await assert.rejects(repo.remove(second.id), /no longer exists/);
  db.close();
  db = new DatabaseSync(file);
  const reopened = await createMemoryRepository(adapter(db), now);
  assert.deepEqual(await reopened.list(), [{ ...first, text }]);
});

test('search ignores case and handles literal symbols, Unicode and empty input', () => {
  const notes = [{ text: 'Café 100%' }, { text: 'Cafe 1000' }];
  assert.deepEqual(searchMemories(notes, ' CAFE\u0301 '), [notes[0]]);
  assert.deepEqual(searchMemories(notes, '100%'), [notes[0]]);
  assert.deepEqual(searchMemories(notes, 'missing'), []);
  assert.deepEqual(searchMemories(notes, 'caf'), notes);
  assert.equal(searchMemories(notes, ' '), notes);
});

test('legacy notes survive preview setup, reopening, late responses and row ID reuse', async t => {
  const dir = mkdtempSync(join(tmpdir(), 'dosomething-links-'));
  const file = join(dir, 'legacy.db');
  let db = new DatabaseSync(file);
  t.after(() => {
    if (db.isOpen) db.close();
    rmSync(dir, { recursive: true });
  });
  db.exec(`CREATE TABLE memories (id INTEGER PRIMARY KEY, text TEXT NOT NULL, capturedAt TEXT NOT NULL);
    INSERT INTO memories VALUES (1, 'Try https://example.org', '2026-01-01T00:00:00.000Z');`);
  const repo = await createMemoryRepository(adapter(db), now);
  const [original] = await repo.list();
  const preview = { title: 'Garden', description: 'Weekend workshop' };
  assert.equal(await repo.savePreview(original, preview), true);
  db.close();
  db = new DatabaseSync(file);
  const reopened = await createMemoryRepository(adapter(db), now);
  const notes = await reopened.list();
  assert.deepEqual(notes, [{ ...original, preview }]);
  assert.equal(searchMemories(notes, 'garden').length, 1);
  assert.equal(searchMemories(notes, 'workshop').length, 1);
  await reopened.edit(original.id, 'Edited');
  assert.equal(await reopened.savePreview(original, preview), false);
  const [edited] = await reopened.list();
  assert.equal(edited.preview, undefined);
  await reopened.savePreview(edited, preview);
  await reopened.remove(edited.id);
  assert.equal(await reopened.savePreview(edited, preview), false);
  const replacement = await reopened.capture('New note');
  assert.deepEqual(await reopened.list(), [replacement]);
});

test('a damaged preview cannot hide a saved note', async t => {
  const db = new DatabaseSync(':memory:');
  t.after(() => db.close());
  const repo = await createMemoryRepository(adapter(db), now);
  const note = await repo.capture('https://example.org');
  db.prepare('INSERT INTO link_previews VALUES (?, ?)').run(note.id, '{invalid');
  assert.deepEqual(await repo.list(), [note]);
});
