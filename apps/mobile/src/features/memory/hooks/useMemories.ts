import type { Memory } from '@dosomething/domain';
import { openDatabaseAsync } from 'expo-sqlite';
import { fetch } from 'expo/fetch';
import { loadPreview } from '../links';
import { useCallback, useEffect, useState } from 'react';
import { createMemoryRepository } from '../memoryRepository';

type Repository = Awaited<ReturnType<typeof createMemoryRepository>>;
let connection: Promise<Repository> | undefined;

// Share one connection for the app lifetime, including across screen remounts.
function connect() {
  connection ??= openDatabaseAsync('dosomething.db')
    .then(db => createMemoryRepository(db, () => new Date()))
    .catch(error => {
      connection = undefined;
      throw error;
    });
  return connection;
}

export function useMemories() {
  const [memories, setMemories] = useState<readonly Memory[]>([]);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    connect().then(repo => repo.list()).then(rows => {
      if (!active) return;
      setMemories(rows);
      setStatus('ready');
    }).catch(() => {
      if (active) setStatus('error');
    });
    return () => { active = false; };
  }, [attempt]);

  function retry() {
    setStatus('loading');
    setAttempt(value => value + 1);
  }

  async function capture(text: string) {
    const repo = await connect();
    const saved = await repo.capture(text);
    setMemories(previous => [saved, ...previous]);
  }

  const previewLink = useCallback(async (memory: Memory, url: URL) => {
    const preview = await loadPreview(url, fetch);
    const repo = await connect();
    if (await repo.savePreview(memory, preview)) {
      setMemories(previous => previous.map(item =>
        item === memory ? Object.freeze({ ...item, preview }) : item
      ));
    }
  }, []);

  async function edit(id: string, text: string) {
    const repo = await connect();
    await repo.edit(id, text);
    setMemories(previous => previous.map(item =>
      item.id === id ? Object.freeze({ id, text, capturedAt: item.capturedAt }) : item
    ));
  }

  async function remove(id: string) {
    const repo = await connect();
    await repo.remove(id);
    setMemories(previous => previous.filter(item => item.id !== id));
  }

  return { memories, capture, edit, remove, previewLink, status, retry };
}
