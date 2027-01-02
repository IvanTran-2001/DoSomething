import { validateMemoryText, type Memory, type LinkPreview } from '@dosomething/domain';
import type { SQLiteDatabase } from 'expo-sqlite';

type Database = Pick<SQLiteDatabase, 'execAsync' | 'runAsync' | 'getAllAsync'>;

// Preview data is disposable. A damaged cache entry must never hide the original note.
function readPreview(metadata: string | null): LinkPreview | undefined {
  if (!metadata) return;
  try {
    const value = JSON.parse(metadata);
    if (typeof value?.title !== 'string' || typeof value.description !== 'string') return;
    if (value.imageUrl !== undefined) {
      if (typeof value.imageUrl !== 'string') return;
      const url = new URL(value.imageUrl);
      if (url.protocol !== 'https:' || url.username || url.password) return;
    }
    return Object.freeze(value);
  } catch {
    return;
  }
}

export async function createMemoryRepository(db: Database, now: () => Date) {
  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS memories (
      id INTEGER PRIMARY KEY,
      text TEXT NOT NULL,
      capturedAt TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS link_previews (
      memoryId INTEGER PRIMARY KEY,
      metadata TEXT NOT NULL
    );
    CREATE TRIGGER IF NOT EXISTS clear_preview_on_edit AFTER UPDATE OF text ON memories
    BEGIN DELETE FROM link_previews WHERE memoryId = OLD.id; END;
    CREATE TRIGGER IF NOT EXISTS clear_preview_on_delete AFTER DELETE ON memories
    BEGIN DELETE FROM link_previews WHERE memoryId = OLD.id; END;
  `);

  return {
    async capture(text: string): Promise<Memory> {
      validateMemoryText(text);
      const capturedAt = now().toISOString();
      const result = await db.runAsync(
        'INSERT INTO memories (text, capturedAt) VALUES (?, ?)',
        text, capturedAt,
      );
      return Object.freeze({ id: String(result.lastInsertRowId), text, capturedAt });
    },

    async edit(id: string, text: string): Promise<void> {
      validateMemoryText(text);
      const result = await db.runAsync('UPDATE memories SET text = ? WHERE id = ?', text, id);
      if (result.changes !== 1) throw new Error('Memory no longer exists');
    },

    async remove(id: string): Promise<void> {
      const result = await db.runAsync('DELETE FROM memories WHERE id = ?', id);
      if (result.changes !== 1) throw new Error('Memory no longer exists');
    },

    async savePreview(memory: Memory, preview: LinkPreview) {
      // Ignore a late response if the note was edited or removed during the request.
      const result = await db.runAsync(
        `INSERT OR REPLACE INTO link_previews (memoryId, metadata)
         SELECT id, ? FROM memories WHERE id = ? AND text = ? AND capturedAt = ?`,
        JSON.stringify(preview), memory.id, memory.text, memory.capturedAt,
      );
      return result.changes === 1;
    },

    async list(): Promise<readonly Memory[]> {
      // Sort by the numeric key even though the domain exposes string IDs.
      const rows = await db.getAllAsync<Memory & { metadata: string | null }>(
        `SELECT CAST(id AS TEXT) AS id, text, capturedAt, metadata FROM memories
         LEFT JOIN link_previews ON memoryId = memories.id ORDER BY memories.id DESC`,
      );
      return rows.map(({ metadata, ...row }) => {
        const preview = readPreview(metadata);
        return Object.freeze(preview ? { ...row, preview } : row);
      });
    },
  };
}
