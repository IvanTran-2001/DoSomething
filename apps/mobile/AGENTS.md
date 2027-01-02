# Mobile

- Read [the screen guide](../../docs/mobile/screens.md) for page changes and [the visual guide](../../docs/mobile/design.md) for styling.
- App.tsx composes providers and the entry screen or navigator. Keep screen layouts, UI state and storage under src/features/<feature>. Pure business rules live in packages/domain.
- Prefer existing src/ui primitives. Add an abstraction for a real shared pattern. Keep feature language and actions outside shared components.
- Use Expo-compatible dependencies. Check loading, error, empty and populated states, keyboards, safe areas, large text and screen reader labels. Export iOS and Android when changing native dependencies. Report what was actually tested.
