# DoSomething

[![CI](https://github.com/IvanTran-2001/DoSomething/actions/workflows/ci.yml/badge.svg)](https://github.com/IvanTran-2001/DoSomething/actions/workflows/ci.yml)

A mobile assistant for remembering things you want to try and rediscovering them when the moment fits. Type an idea or paste a link and tap **Remember**. The list shows the newest captures first. Memories persist in SQLite on this device. Search saved text or tap Edit to change or permanently delete a note. There is no cloud sync. Use synthetic notes while testing.

Save a web link with or without a note. [Link previews](docs/links.md) are optional. The app contacts a site only when you choose to load its preview, open the link or view a thumbnail.

## Run locally

Use Node.js 24 and pnpm 10.34.11. From the repository root run

```sh
pnpm install --frozen-lockfile
pnpm typecheck
pnpm test
pnpm start
```

If your pnpm version differs, replace each occurrence of `pnpm` above with `npx --yes pnpm@10.34.11`. In Expo press i for an installed iOS simulator or a for an Android emulator.

Expo loads [index.ts](apps/mobile/index.ts), which registers [App.tsx](apps/mobile/App.tsx) as the React Native root. Strict TypeScript checks the app without emitting JavaScript. Expo handles bundling.

See the [documentation index](docs/README.md), [workspace decision](docs/adr/0001-workspace.md), [roadmap](ROADMAP.md) and [agent guide](AGENTS.md).

## Project status

Early development. The project name is provisional. Ownership and project licensing are pending. External contributions are on hold. The [Expo template licence](docs/EXPO-TEMPLATE-LICENSE) covers upstream template material.

## Memory domain

The [memory store](packages/domain/src/memory.ts) supports capture, lookup by ID and newest-first listing in one session. The [mobile repository](apps/mobile/src/features/memory/memoryRepository.ts) uses the shared text validation rule and stores captures in SQLite. Run `pnpm test` with Node 24 to exercise the [acceptance criteria](docs/memory.md) using synthetic data.
