# Prompt: Install Songbird Skill And Use Songbird By CLI

You are working in a project that should be reviewed or improved with Songbird.

First, install the Songbird agent skill for your agent:

```bash
npx skills add Bikz/songbird-skills --skill songbird --agent codex --global --yes
```

If you are Claude Code, use:

```bash
npx skills add Bikz/songbird-skills --skill songbird-claude-design --agent claude-code --global --yes
```

If the user wants no anonymous install telemetry, prefix the install command:

```bash
DISABLE_TELEMETRY=1 npx skills add Bikz/songbird-skills --skill songbird --agent codex --global --yes
```

Then use Songbird entirely through its CLI:

1. Try `songbird status --json --compact`.
2. If `songbird` is not on `PATH`, try `~/.songbird/bin/songbird status --json --compact`.
3. If the Songbird repo is the current project, use `npm run songbird -- status --json --compact` or `node bin/songbird.mjs status --json --compact`.
4. If no CLI works, tell the user exactly what is missing: Songbird app not installed/open, shim missing from `~/.songbird/bin`, local server not running, or auth not connected.
5. Discover commands with `songbird schema --json` or `songbird help --json`; do not infer command contracts from memory.
6. For existing app screenshots or a codebase, create visible Songbird canvas evidence with `codebase map` or `project import-screens`.
7. For new design concepts, use `design run ... --jsonl --present`.
8. Watch jobs to completion, then run `project report`, `project quality --json --contact-sheet`, and `project diagnostics`.
9. Report exact project ids, artifact paths, quality codes, and blockers. Never print secrets.

Treat the Songbird CLI as the source of truth for all Songbird state.

