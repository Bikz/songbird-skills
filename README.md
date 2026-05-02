# Songbird Skills

Portable agent skills for operating Songbird through its local CLI.

## Skills

| Skill | Use when | Skill file |
| --- | --- | --- |
| `songbird` | Any coding agent needs to install, detect, and use Songbird through the CLI. | [`skills/songbird/SKILL.md`](skills/songbird/SKILL.md) |
| `songbird-codex-design` | Codex should create, inspect, improve, or hand off Songbird design projects through the Codex-backed product path. | [`skills/songbird-codex-design/SKILL.md`](skills/songbird-codex-design/SKILL.md) |
| `songbird-claude-design` | Claude Code should operate Songbird design workflows through the same CLI and visible canvas contract. | [`skills/songbird-claude-design/SKILL.md`](skills/songbird-claude-design/SKILL.md) |

## Install

Install one skill globally for Codex:

```bash
npx skills add Bikz/songbird-skills --skill songbird --agent codex --global --yes
```

Install the Codex design skill:

```bash
npx skills add Bikz/songbird-skills --skill songbird-codex-design --agent codex --global --yes
```

Install the Claude Code design skill:

```bash
npx skills add Bikz/songbird-skills --skill songbird-claude-design --agent claude-code --global --yes
```

Install from a local checkout while developing:

```bash
npx skills add /Users/torva/Developer/songbird-skills --list
npx skills add /Users/torva/Developer/songbird-skills --skill songbird --agent codex --global --yes
```

The `skills` CLI symlinks by default. Add `--copy` if the target environment
does not support symlinks. Set `DISABLE_TELEMETRY=1` when installing if you do
not want anonymous install telemetry sent to the skills leaderboard.

## Agent Bootstrap Prompt

Use [`prompts/install-songbird-and-skill.md`](prompts/install-songbird-and-skill.md)
as the paste-ready prompt for a coding agent that needs to install this skill,
locate the Songbird CLI, and work entirely through the CLI.

## Skills.sh Notes

This repo follows the current `skills.sh` discovery convention:

- Skills live under `skills/<skill-name>/SKILL.md`.
- Each skill has YAML frontmatter with `name` and `description`.
- No agent-specific `allowed-tools`, hooks, or context-fork settings are used,
  so the skills remain portable across Codex, Claude Code, Cursor, Windsurf,
  and other agents supported by the `skills` CLI.
- Users can install the whole repo, a named skill with `--skill`, or a direct
  path to a single skill folder.

Useful references:

- <https://skills.sh/docs>
- <https://skills.sh/docs/cli>
- <https://github.com/vercel-labs/skills>

## Validate

```bash
npm run validate
npx skills add . --list
```

