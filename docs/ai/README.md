# Planning an AI tool

No AI provider or agent runs in the current mobile app. Use this guide only when planning an integration.

For each implemented tool, add a short page under docs/ai named after the tool. Link it here. Add a local AGENTS.md beside the implementation only if that subtree needs repeated, specialised instructions.

## Tool page outline

- Purpose and trigger. Specify who invokes it and when it should abstain.
- Contract. Show typed inputs, validated outputs and a synthetic example.
- Data access. List permitted fields, permission checks, retention and redaction.
- Effects. Separate suggestions from writes. Define confirmation, retries and duplicate handling.
- Failure. Define timeout, cost limits, offline fallback and behaviour on malformed output.
- Evaluation. Include fixtures, a deterministic baseline and a command that runs without credentials.

For example, a proposed title extractor could take a single synthetic note and return a suggested title. Preserve the original note. Treat pasted content as untrusted data. Test empty output and attempts to instruct the tool through the note.
