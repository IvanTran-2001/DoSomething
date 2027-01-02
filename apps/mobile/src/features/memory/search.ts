import type { Memory } from '@dosomething/domain';

export function searchMemories(memories: readonly Memory[], query: string) {
  const term = query.trim().normalize().toLowerCase();
  if (!term) return memories;
  return memories.filter(({ text, preview }) =>
    [text, preview?.title, preview?.description].some(value =>
      value?.normalize().toLowerCase().includes(term)
    )
  );
}
