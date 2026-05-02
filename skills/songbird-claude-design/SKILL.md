---
name: songbird-claude-design
description: Use when Claude Code should operate Songbird design workflows through the local Songbird CLI, including installing/detecting the CLI, importing screenshots, generating or redesigning screens, watching jobs, and reporting quality proof.
---

# Songbird Claude Design

Claude Code should use Songbird's CLI as the source of truth and keep design
work visible in the Songbird canvas.

## Setup

```bash
npx skills add Bikz/songbird-skills --skill songbird-claude-design --agent claude-code --global --yes
songbird status --json --compact
```

If `songbird` is unavailable, try `~/.songbird/bin/songbird`. If neither works,
ask the user to open Songbird and copy the CLI setup command from the account
menu's "CLI for agents" panel. In repo-local Songbird work, use
`npm run songbird -- ...` or `node bin/songbird.mjs ...`.

## Operating Rules

1. Discover command syntax with `songbird schema --json` or
   `songbird help --json`.
2. Use JSON/JSONL outputs and summarize only the relevant state.
3. For existing screenshots, use `project import-screens`; for existing apps,
   use `codebase map`; for new concepts, use `design run`.
4. Use `--present` when the human should see Claude's focus in the Songbird UI.
5. Watch generation to terminal JSONL envelopes before calling the work done.
6. Run `project quality --json --contact-sheet`, `project report`, and
   `project diagnostics` as the proof surface.
7. Use `project export` for a design bundle and `project open-in-codex` when the
   next step is implementation.

## Guardrails

- Do not bypass Songbird with standalone design/image tools unless the user
  explicitly asks.
- Do not print secrets.
- Do not mutate or delete Songbird projects unless the user requested it.
- When blocked, state the exact command/action needed: install/open app, add CLI
  shim to PATH, start server, sign in, or provide missing files.

## Response Shape

Report CLI path used, server/auth readiness, project id, generated or imported
screen counts, quality result, artifact paths, and blockers.

