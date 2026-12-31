export interface Memory {
  readonly id: string;
  readonly text: string;
  readonly capturedAt: string;
}

interface MemorySources {
  nextId: () => string;
  now: () => Date;
}

export function createMemoryStore({ nextId, now }: MemorySources) {
  const records = new Map<string, Memory>();

  return {
    capture(text: string): Memory {
      if (!text.trim()) throw new Error('Memory text cannot be blank');

      const id = nextId();
      if (!id.trim()) throw new Error('Memory ID cannot be blank');
      if (records.has(id)) throw new Error('Duplicate memory ID');

      const memory = Object.freeze({ id, text, capturedAt: now().toISOString() });
      records.set(id, memory);
      return memory;
    },

    get(id: string): Memory | undefined {
      return records.get(id);
    },

    list(): readonly Memory[] {
      // Insertion order keeps captures ordered even when the clock repeats.
      return Array.from(records.values()).reverse();
    },
  };
}
