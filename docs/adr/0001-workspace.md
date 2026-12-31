# 0001 · Start with one mobile workspace

Adopted for the scaffold. The app uses Expo and React Native to share mobile UI across platforms. A pnpm workspace adds a root manifest and a shared lockfile, allowing future packages to be tested independently.

Keep only apps/mobile today. Extract packages/domain when capture rules arrive so tests can run without a simulator. Add provider adapters when a feature needs them. This defers the cost of a backend, build orchestrator and AI SDK while keeping UI code separate from future ranking decisions.
