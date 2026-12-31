# DoSomething

A mobile assistant for remembering things you want to try and rediscovering them when the moment fits. This scaffold displays the app name. It collects no personal data.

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

See the [workspace decision](docs/adr/0001-workspace.md), [roadmap](ROADMAP.md) and [agent guide](AGENTS.md).

## Project status

Local development only. Public naming, ownership and project licensing are pending. The [Expo template licence](docs/EXPO-TEMPLATE-LICENSE) covers upstream template material.

## Memory domain

The [memory store](packages/domain/src/memory.ts) supports capture, lookup by ID and newest-first listing in one session. It is independent of the mobile UI. Run `pnpm test` with Node 24 to exercise the [acceptance criteria](docs/memory.md) using synthetic data.
