---
name: songbird
description: Use when an agent needs to install, detect, and operate the local Songbird app through its CLI for design generation, screenshot import, codebase mapping, diagnostics, quality checks, exports, or implementation handoff.
---

# Songbird

Use Songbird through the local CLI. Do not infer Songbird state from screenshots,
visible UI, or memory when CLI JSON is available.

## Start Here

```bash
songbird status --json --compact
songbird schema --json
```

If `songbird` is not on `PATH`, try:

```bash
~/.songbird/bin/songbird status --json --compact
```

In the Songbird repo, use:

```bash
npm run songbird -- status --json --compact
node bin/songbird.mjs status --json --compact
```

Only pass `--server` when overriding discovery for a known local server URL.

## Workflow

1. Run `status --json --compact` and report server/auth/provider readiness.
2. Run `schema --json` or `help --json` before using unfamiliar commands.
3. For existing products, make visible canvas evidence first with `codebase map`
   or `project import-screens`; do not hide screenshots only as references.
4. For new concepts, use `design run ... --jsonl --present`.
5. Attach hidden inspiration with repeatable `--reference <path>` only when the
   files are context, not source screens for review.
6. Use `--present` or `--follow-ui` when the human should see agent focus.
7. After each non-trivial job, run `project report`, `project diagnostics`, and
   `project quality --json --contact-sheet`.
8. Use `project export` and `project open-in-codex` for handoff instead of
   manually collecting screenshots.

## Guardrails

- Keep normal generation on Songbird's Codex-backed product path.
- Use direct image-provider commands only for explicit speed/provider tests.
- Never print secrets from env files, keychains, logs, runtime state, or CLI
  output.
- If blocked, report the exact missing action: install/open Songbird, add
  `~/.songbird/bin` to `PATH`, start the local server, sign in, or provide the
  right local file path.
- Do not run release, publish, delete, or destructive commands unless the user
  explicitly asks.

## Completion

End with CLI used, server/auth state, project id, job status, quality result,
artifact paths, and any blockers.

