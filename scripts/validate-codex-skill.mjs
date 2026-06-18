#!/usr/bin/env node
import { existsSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const repoRoot = join(scriptDir, "..");
const failures = [];

const skills = [
  {
    name: "project-start",
    references: [
      "handoff-to-multiagent.md",
      "persona-journey-contracts.md",
      "project-context-files.md",
      "question-patterns.md"
    ]
  },
  {
    name: "multiagent-dev-pm",
    references: [
      "pm-review.md",
      "task-contract.md",
      "worker-report.md",
      "workflow-states.md"
    ]
  },
  {
    name: "ui-ux-product-polish",
    references: [
      "accessibility-baseline.md",
      "product-quality-gate.md",
      "ui-review-checklist.md"
    ]
  }
];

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

requireFile("README.md");
requireFile("LICENSE");
requireFile("CONTRIBUTING.md");
requireFile("tests/prompts.md");
requireFile("tests/forward-test-results.md");
requireFile("examples/README.md");
requireFile("examples/product-service-intake.md");
requireFile("examples/codex-tooling-workflow.md");
requireFile("examples/multiagent-dev-pm-csv-import.md");
requireFile("examples/ui-ux-product-polish-dashboard.md");

for (const skill of skills) {
  const skillMarkdown = requireFile(`${skill.name}/SKILL.md`);
  const agentYaml = requireFile(`${skill.name}/agents/openai.yaml`);

  for (const reference of skill.references) {
    requireFile(`${skill.name}/references/${reference}`);
  }

  if (skillMarkdown) {
    const frontmatter = parseFrontmatter(skillMarkdown);
    if (!frontmatter) {
      fail(`${skill.name}/SKILL.md must start with YAML frontmatter.`);
    } else {
      if (frontmatter.get("name") !== skill.name) {
        fail(`${skill.name}/SKILL.md frontmatter must include name: ${skill.name}.`);
      }

      const description = frontmatter.get("description") || "";
      if (description.length < 40 || description.split(/\s+/).length < 8) {
        fail(`${skill.name}/SKILL.md frontmatter needs a nontrivial description.`);
      }
    }
  }

  if (agentYaml && !agentYaml.includes(`$${skill.name}`)) {
    fail(`${skill.name}/agents/openai.yaml must mention $${skill.name}.`);
  }
}

if (failures.length > 0) {
  console.error("Codex skill validation failed:");
  for (const failure of failures) {
    console.error(`- ${failure}`);
  }
  process.exit(1);
}

console.log("Codex skill validation passed.");
