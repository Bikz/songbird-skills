import fs from "node:fs";
import path from "node:path";

const repoRoot = path.resolve(new URL("..", import.meta.url).pathname);
const skillsDir = path.join(repoRoot, "skills");

function fail(message) {
  console.error(message);
  process.exitCode = 1;
}

function readSkillFrontmatter(contents, filePath) {
  const match = contents.match(/^---\n([\s\S]*?)\n---\n/);
  if (!match) {
    fail(`${filePath}: missing YAML frontmatter`);
    return {};
  }

  const fields = {};
  for (const line of match[1].split("\n")) {
    const pair = line.match(/^([a-zA-Z0-9_-]+):\s*"?([^"]+)"?\s*$/);
    if (pair) fields[pair[1]] = pair[2].trim();
  }
  return fields;
}

if (!fs.existsSync(skillsDir)) {
  fail("skills/ directory is missing");
} else {
  const entries = fs
    .readdirSync(skillsDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();

  if (entries.length === 0) fail("No skills found under skills/");

  for (const entry of entries) {
    const skillPath = path.join(skillsDir, entry, "SKILL.md");
    if (!fs.existsSync(skillPath)) {
      fail(`${entry}: missing SKILL.md`);
      continue;
    }

    const contents = fs.readFileSync(skillPath, "utf8");
    const fields = readSkillFrontmatter(contents, skillPath);
    if (!fields.name) fail(`${skillPath}: missing frontmatter name`);
    if (!fields.description) fail(`${skillPath}: missing frontmatter description`);
    if (fields.name && fields.name !== entry) {
      fail(`${skillPath}: frontmatter name must match folder name "${entry}"`);
    }
    if (fields.description && fields.description.length < 40) {
      fail(`${skillPath}: description should be specific enough to trigger well`);
    }
  }
}

if (!process.exitCode) {
  console.log("Validated Songbird skills.");
}

