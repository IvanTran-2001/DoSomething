import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createMemoryStore } from '../src/memory.ts';

const instant = '2026-01-01T12:00:00.000Z';

function makeStore() {
  let sequence = 0;
  return createMemoryStore({
    nextId: () => `note-${++sequence}`,
    now: () => new Date(instant),
  });
}

test('retrieves the original note and link exactly as captured', () => {
  const store = makeStore();
  const text = '  Try a pottery class 🏺\nhttps://example.org/clay  ';
  const saved = store.capture(text);
  assert.deepEqual(saved, { id: 'note-1', text, capturedAt: instant });
  assert.deepEqual(store.get(saved.id), saved);
  assert.equal(store.get('missing'), undefined);
});

test('rejects blank input before allocating an ID', () => {
  const store = makeStore();
  for (const text of ['', ' \t\n']) {
    assert.throws(() => store.capture(text), /text cannot be blank/);
  }
  assert.deepEqual(store.list(), []);
  assert.equal(store.capture('Visit the moon garden').id, 'note-1');
});

test('repeated notes remain distinct and newest first at the same instant', () => {
  const store = makeStore();
  const first = store.capture('Try stargazing');
  const second = store.capture(first.text);
  assert.notEqual(first.id, second.id);
  assert.deepEqual(store.list(), [second, first]);
  assert.deepEqual(store.get(first.id), first);
});

test('invalid IDs cannot replace an existing note', () => {
  const ids = ['a', ' ', 'a'];
  const store = createMemoryStore({
    nextId: () => ids.shift() ?? '',
    now: () => new Date(instant),
  });
  const original = store.capture('Sketch a comet');
  assert.throws(() => store.capture('Another idea'), /ID cannot be blank/);
  assert.throws(() => store.capture('Another idea'), /Duplicate memory ID/);
  assert.deepEqual(store.list(), [original]);
});

test('returned records, list snapshots and separate sessions protect stored data', () => {
  const store = makeStore();
  const saved = store.capture('Visit a fictional museum');
  const snapshot = store.list();
  assert.equal(Reflect.set(saved, 'text', 'Changed'), false);
  store.capture('Make a kite');
  assert.deepEqual(snapshot, [saved]);
  assert.equal(store.get(saved.id)?.text, 'Visit a fictional museum');
  assert.deepEqual(makeStore().list(), []);
});
