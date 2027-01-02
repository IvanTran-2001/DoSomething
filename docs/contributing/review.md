# Reviewing and merging a change

The owner reviews new work locally before it goes public. A request to start the next implementation is the checkpoint for the previous task. Questions and revisions stay in the current review cycle. An explicit hold overrides the checkpoint.

1. Inspect the working tree and branch against the latest main. Separate unrelated edits. Review new files, including screenshots and logs, for secrets and personal data.
2. Run the pinned pnpm typecheck and test scripts. Update affected docs and run relevant platform checks. Stage only the previous task and inspect the staged diff before committing.
3. Push the feature branch. Reuse an existing open PR for that branch or create one targeting main. Follow the [PR template](../../.github/pull_request_template.md). Include the user impact, data changes, test evidence and outstanding limitations. Distinguish bundle exports from device testing.
4. Verify the PR file list and head commit. Wait for required CI and repository review rules. If a check fails, diagnose it. Keep new fixes available for local review. Never use an admin bypass. Recheck after any change to the head.
5. Merge the verified PR through GitHub. Confirm its merge commit is on main, fast-forward the local base safely and create a fresh feature branch for the next task. Preserve local work. Report the PR link, merge result and outstanding checks.

Leave the new implementation unstaged and local until the next checkpoint. This is an agent workflow, not a Git hook.
