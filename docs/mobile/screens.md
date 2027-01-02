# Screens and navigation

The only route today is [MemoryScreen](../../apps/mobile/src/features/memory/MemoryScreen.tsx). App.tsx mounts it inside the global providers.

## Adding a screen

1. Put a detail view for an existing memory beside MemoryScreen in src/features/memory. Pass a stable memory ID. Load current data through a feature hook and handle a missing record.
2. Start a different feature, such as discovery, in src/features/discover/DiscoverScreen.tsx when its behaviour exists.
3. When a second route ships, register both in a typed navigator under src/navigation. App.tsx should mount that navigator. Test back navigation, keyboard dismissal and refreshed data on return.
4. Wrap each screen in PaperPage. Choose one scroll owner per page. FlatList already scrolls, so avoid nesting it in a vertical ScrollView.

## Ownership

Screen components arrange the view. Components inside a feature own specific interactions. Hooks coordinate state. Repositories own device I/O. Shared validation belongs to packages/domain.

Keep a memory-specific card in the feature. A button, wordmark or page shell with no knowledge of memories belongs in [shared UI](../../apps/mobile/src/ui). Promote additional controls when another page needs the same behaviour. Avoid empty directories for planned work.
