#!/usr/bin/env node
import { existsSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const repoRoot = join(scriptDir, "..");
const failures = [];

function fail(message) {
  failures.push(message);
}

function requireFile(relativePath) {
  const absolutePath = join(repoRoot, relativePath);
  if (!existsSync(absolutePath)) {
    fail(`Missing required file: ${relativePath}`);
    return "";
  }
  if (!statSync(absolutePath).isFile()) {
    fail(`Expected a file: ${relativePath}`);
    return "";
  }
  return readFileSync(absolutePath, "utf8");
}

function parseFrontmatter(markdown) {
  const match = markdown.match(/^---\n([\s\S]*?)\n---\n/);
  if (!match) {
    return null;
  }

  const fields = new Map();
  for (const line of match[1].split("\n")) {
    const field = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (field) {
      fields.set(field[1], field[2].trim().replace(/^["']|["']$/g, ""));
    }
  }
  return fields;
}

const skillMarkdown = requireFile("project-start/SKILL.md");
const agentYaml = requireFile("project-start/agents/openai.yaml");
requireFile("README.md");
requireFile("LICENSE");
requireFile("CONTRIBUTING.md");
requireFile("tests/prompts.md");
requireFile("tests/forward-test-results.md");
requireFile("examples/README.md");
requireFile("examples/product-service-intake.md");
requireFile("examples/codex-tooling-workflow.md");

if (skillMarkdown) {
  const frontmatter = parseFrontmatter(skillMarkdown);
  if (!frontmatter) {
    fail("project-start/SKILL.md must start with YAML frontmatter.");
  } else {
    if (frontmatter.get("name") !== "project-start") {
      fail("project-start/SKILL.md frontmatter must include name: project-start.");
    }

    const description = frontmatter.get("description") || "";
    if (description.length < 40 || description.split(/\s+/).length < 8) {
      fail("project-start/SKILL.md frontmatter needs a nontrivial description.");
    }
  }
}

if (agentYaml && !agentYaml.includes("$project-start")) {
  fail("project-start/agents/openai.yaml must mention $project-start.");
}

if (failures.length > 0) {
  console.error("Codex skill validation failed:");
  for (const failure of failures) {
    console.error(`- ${failure}`);
  }
  process.exit(1);
}

console.log("Codex skill validation passed.");
