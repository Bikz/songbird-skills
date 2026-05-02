# Songbird Skills Agent Instructions

Keep this repository portable across agent runtimes.

- Put publishable skills under `skills/<skill-name>/SKILL.md`.
- Keep frontmatter to `name` and `description` unless an agent-specific feature
  is required and documented.
- Prefer concise skill bodies and link to references instead of embedding long
  Songbird runbooks.
- Do not include secrets, local tokens, private runtime-state paths, or cloud
  credentials in examples.
- Use `songbird schema --json`, `songbird help --json`, and
  `songbird status --json --compact` as the source of truth for CLI behavior.
- Keep normal design generation on the Codex-backed Songbird product path.
- Run `npm run validate` and `npx skills add . --list` before publishing.

