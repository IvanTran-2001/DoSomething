export interface LinkPreview {
  readonly title: string;
  readonly description: string;
  readonly imageUrl?: string;
}

export interface Memory {
  readonly id: string;
  readonly text: string;
  readonly capturedAt: string;
  readonly preview?: LinkPreview;
}

export function validateMemoryText(text: string): void {
  if (!text.trim()) throw new Error('Memory text cannot be blank');
}

interface MemorySources {
  nextId: () => string;
  now: () => Date;
}

export function createMemoryStore({ nextId, now }: MemorySources) {
  const records = new Map<string, Memory>();

  return {
    capture(text: string): Memory {
      validateMemoryText(text);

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
