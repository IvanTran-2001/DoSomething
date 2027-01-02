# Working on DoSomething

Read README.md and the relevant records under docs/adr before editing. The blueprint is a working draft. Treat proposed features as future work.

- Make one reviewable change at a time. Start features with a short issue or local acceptance criteria. Explain data flow, trade-offs, edge cases, checks and limitations.
- Keep apps/mobile/App.tsx limited to root providers, global configuration and the entry screen or navigator. Group screens, components and hooks under src/features/<feature> in the mobile app.
- Keep React Native screens in apps/mobile. Put reusable business rules in plain strict TypeScript when they emerge. Pass clocks, storage and provider access into those rules explicitly.
- Keep future AI calls behind typed interfaces. Validate outputs before using them. Test with deterministic fakes and synthetic inputs. Keep credentials off the client.
- Avoid new dependencies without explaining their cost. Measure slow paths before optimising. Keep network and expensive work out of render functions.
- Use the pinned pnpm version. Run pnpm typecheck and relevant tests. Add behavioural tests with the first domain logic. Report unverified platforms.
- Never commit secrets, personal captures or real location traces. No live providers, background location or bookings in the first slice.
- Seek founder review for major architecture changes, licensing and publication. Keep work local until explicitly authorised.
