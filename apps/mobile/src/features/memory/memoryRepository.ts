import { validateMemoryText, type Memory } from '@dosomething/domain';
import type { SQLiteDatabase } from 'expo-sqlite';

type Database = Pick<SQLiteDatabase, 'execAsync' | 'runAsync' | 'getAllAsync'>;

export async function createMemoryRepository(db: Database, now: () => Date) {
  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS memories (
      id INTEGER PRIMARY KEY,
      text TEXT NOT NULL,
      capturedAt TEXT NOT NULL
    )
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

    async list(): Promise<readonly Memory[]> {
      // Sort by the numeric key even though the domain exposes string IDs.
      const rows = await db.getAllAsync<Memory>(
        'SELECT CAST(id AS TEXT) AS id, text, capturedAt FROM memories ORDER BY memories.id DESC',
      );
      return rows.map(row => Object.freeze(row));
    },
  };
}
