# Working on DoSomething

## Review boundary

- Before each new implementation task, inspect the current branch, remote, status, diff and untracked files. Review the previous task's work for secrets, personal data and unrelated edits. Run relevant checks, stage only the reviewed task files, commit and push to the matching feature branch. Verify the remote tip. Skip an empty checkpoint. Never force-push.
- For the previous task, create or update a pull request into main using the repository template. Verify the diff and head SHA. Wait for required checks, resolve review blockers and merge only that verified head through GitHub. Do not bypass protections or merge unrelated PRs. Confirm the merge and start the next task on a fresh feature branch from updated main. See [review workflow](docs/contributing/review.md).
- Leave the work created during the current task unstaged, uncommitted and unpushed for review. Follow-up fixes during the same review belong to that task. Questions, explanations and read-only checks never trigger a push.
- If ownership of a change is unclear, leave it untouched. Report any checkpoint failure. Explicit current instructions take precedence.

## Find the relevant guidance

Start with [the docs index](docs/README.md). Read only the topics needed for the change and the applicable AGENTS.md files from repository root down to the target directory. Deeper guidance applies to its subtree. Add local guidance only for recurring rules. Keep tool-specific notes beside that tool.

- Mobile UI and persistence → [mobile guide](apps/mobile/AGENTS.md).
- Shared rules → [domain guide](packages/domain/AGENTS.md).
- Future AI work → [integration notes](docs/ai/README.md). Treat the blueprint as provisional.

## Delivery

- Keep changes incremental. State acceptance criteria, explain data flow and trade-offs, and update affected guides. Record major decisions under docs/adr after review.
- Use pinned pnpm, run pnpm typecheck and pnpm test, and report unverified platforms. Explain new dependencies and measure before optimising.
- Use synthetic test data. Never publish credentials, personal captures, private traces or local paths. Keep provider secrets off the client. Seek founder review for licensing, major architecture changes and releases.
