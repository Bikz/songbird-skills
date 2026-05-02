---
name: songbird-codex-design
description: Use when Codex should create, inspect, improve, or hand off Songbird design projects through the local Songbird CLI, especially Codex-backed generation, mapped screenshots, canvas comments, quality proof, and implementation handoff.
---

# Songbird Codex Design

Use this skill for Codex-led Songbird design work. Keep the human UI and agent
CLI on the same Songbird product path.

## Readiness

```bash
songbird status --json --compact
songbird schema --json
```

If missing from `PATH`, use `~/.songbird/bin/songbird`. In the Songbird repo,
use `npm run songbird -- ...` or `node bin/songbird.mjs ...`.

Report exact blockers without secrets: app not running, account missing, CLI
shim missing, provider unavailable, or local file inaccessible.

## Design Flow

1. If the user provides a live app or repo, run `codebase link` then
   `codebase map ... --watch --jsonl --quiet --present`.
2. If the user provides screenshots, use `project import-screens ... --json
   --present`; prefer manifests when route, flow, redirect, or comment metadata
   exists.
3. If the user wants a new concept, use `design run ... --jsonl --present` with
   model, effort, access, type, name, and references made explicit.
4. For improving a captured flow, use `project redesign-flow ... --source
   capture --watch --jsonl --present`.
5. For one screen, use `project add-screen` or `project regenerate-screen` with
   `--watch --jsonl --present`.
6. For critique and iteration, use `project comments list|focus|apply` instead
   of inventing a separate review system.
7. Verify with `project quality --json --contact-sheet`, `project report`, and
   `project diagnostics`.
8. Handoff with `project export` or `project open-in-codex`.

## Defaults

- Prefer `gpt-5.5`, medium effort, full access unless the user or status says
  another mode is required.
- Keep normal image generation on the Codex provider.
- Use `--present` when the human is watching the UI; use `--no-present` only for
  background automation.
- Preserve visible lineage between captures, comments, concepts, and handoff.

## Output

Return the project id, command family used, ready/running/failed counts, quality
codes, contact sheet path, export/handoff path, and exact next blocker if not
green.

