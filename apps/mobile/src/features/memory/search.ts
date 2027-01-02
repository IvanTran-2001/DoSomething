import type { Memory } from '@dosomething/domain';

export function searchMemories(memories: readonly Memory[], query: string) {
  const term = query.trim().normalize().toLowerCase();
  if (!term) return memories;
  return memories.filter(memory => memory.text.normalize().toLowerCase().includes(term));
}
