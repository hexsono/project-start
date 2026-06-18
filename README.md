# Project Start Skills

This repository contains a small Codex skill pack for starting projects, executing larger development work safely, and improving product UI/UX.

The pack includes:

- `$project-start`: turn an early-stage idea into an initial project kickoff package.
- `$multiagent-dev-pm`: plan, dispatch, review, and verify multi-agent software work.
- `$ui-ux-product-polish`: shape, critique, and polish product UI with user, evidence, accessibility, and responsive checks.

The workflow is intentionally staged:

```text
project-start
  -> multiagent-dev-pm when execution needs workers/review
  -> ui-ux-product-polish when product surfaces need UI/UX judgment
```

## What Project Start Does

Use this skill when a user says things like:

- "I have an idea for a project."
- "Help me start this product."
- "Let's discuss before building."
- "Turn this into something my team can execute."
- "I want a reusable process for starting projects with Codex."

Do not use it for already-scoped implementation tasks, bug fixes, code reviews, CI fixes, routine documentation edits, or requests where the user clearly wants execution rather than kickoff discussion.

The skill helps Codex produce a project kickoff package:

- Objective
- Target user and scenario
- Persona and journey map when the project affects user experience
- First usable loop
- Route, workflow, or experience contract
- In-scope and out-of-scope boundaries
- Deliverables
- Validation criteria
- Recommended context files
- First execution slice
- Execution mode recommendation: continue discussion, document context, execute directly after approval, or prepare a multi-agent handoff

For product, UI, service, dashboard, report, or workflow projects, it also produces an experience contract:

- Persona
- Journey stages
- Route or workflow contract
- Acceptance checks
- First UI or workflow slice

## Why It Exists

This repository distills a real working pattern from several project types:

- Long-running platform projects need persistent context files, not only chat history.
- Product demos should start from a complete user loop, not a feature inventory.
- Product-facing UI work needs persona, journey map, route contract, and acceptance checks before broad screen changes.
- Multi-agent experiments need bounded worker contracts before parallel execution.
- Execution workflows need PM control, review, verification, and recording.
- Multi-thread AI work benefits from observable task, report, review, and log state.

`project-start` sits before execution. Once a project is clear enough to build, it can hand off to `multiagent-dev-pm`.

## Install For Codex

Install all skills into `${CODEX_HOME:-$HOME/.codex}/skills`:

```bash
./scripts/install-codex.sh
```

If a skill is already installed and you want to replace it:

```bash
./scripts/install-codex.sh --force
```

Start a new Codex session and ask:

```text
Use $project-start to help me turn this idea into a grounded project kickoff.
```

Other entry prompts:

```text
Use $multiagent-dev-pm to plan this development task and decide whether workers are appropriate.
Use $ui-ux-product-polish to critique this dashboard and suggest focused improvements.
```

## License

Apache-2.0

## Suggested Use

Start with a rough idea:

```text
I want to build a tool for product teams to turn scattered ideas into executable projects.
Use $project-start. First discuss with me, then create the kickoff package.
```

For a software project, after the kickoff is clear and you want execution planning:

```text
Now hand this kickoff package to $multiagent-dev-pm and decide whether to execute directly or create worker tasks.
```

## Examples

See [examples/README.md](examples/README.md) for simulated skill outputs:

- Product/service intake with a persona and journey contract.
- Internal Codex workflow kit with context files and a multi-agent handoff recommendation.
- Multi-agent planning for a CSV import implementation.
- UI/UX critique for a product analytics dashboard.

## Example Output

```text
Project Start Note

Objective:
Create a reusable Codex skill that helps product-minded users turn fuzzy ideas into grounded project kickoffs before implementation.

User / Scenario:
A product manager, founder, operator, or builder has a rough idea and wants Codex to clarify the first version before creating files or assigning work.

First Loop:
User shares a rough idea -> Codex restates it -> asks at most three material questions -> drafts a kickoff package -> user approves or corrects -> Codex creates minimal context files or prepares an execution handoff.

Persona / Journey Contract:
| Stage | User Question | System Answer | Output |
| --- | --- | --- | --- |
| Idea capture | What am I actually trying to start? | Restate the project in concrete terms. | Objective |
| Scope shaping | What is the first useful version? | Identify one complete loop. | First Loop |
| Trust building | What should not be assumed or touched? | Record boundaries and validation. | Scope / Validation |
| Execution choice | Should we build, document, or dispatch? | Recommend direct work or multi-agent handoff. | Execution Mode |

Route / Workflow Contract:
Start in discussion, move to kickoff note, then either create context files or hand off to `multiagent-dev-pm`.

Acceptance Checks:
- The kickoff note identifies user, first loop, scope, validation, and first slice.
- Product/UI/service projects include persona, journey stages, route/workflow contract, and acceptance checks.
- The skill does not start implementation without explicit user intent.
- Multi-agent work is handed off as a package instead of dispatched implicitly.

First Slice:
Create `README.md`, `CURRENT_STATUS.md`, and `project-start/SKILL.md` with references for question patterns, persona journeys, context files, and multi-agent handoff.
```

## Team Adoption

For a team using this skill:

- Product owns the kickoff note and confirms the first loop.
- Design owns or reviews the persona/journey contract when user experience changes.
- Engineering owns feasibility notes, protected areas, and validation commands.
- The team should not treat a kickoff note as a PRD unless the user explicitly asks to expand it.
- A project is ready for execution only when the first loop, scope boundaries, validation, and first slice are clear.
- A project is ready for multi-agent execution only when slices can be bounded by files, acceptance criteria, and verification.

In an existing repo, start by reading existing README/status/planning files. Add new context files only when they help future sessions resume.

## Validation

Before publishing a revision:

```bash
node scripts/validate-codex-skill.mjs
```

The validator has no npm dependencies and checks:

- Each skill has `SKILL.md` frontmatter with the expected `name` and a clear `description`.
- Each skill has `agents/openai.yaml` and its default prompt mentions the skill handle.
- Required reference files exist for all included skills.
- `README.md`, `LICENSE`, `CONTRIBUTING.md`, and `tests/prompts.md` exist.
- `examples/README.md` and the example outputs exist.
- `tests/forward-test-results.md` records at least one fresh-session behavior test.

## Repository Layout

```text
project-start-skill/
  README.md
  CURRENT_STATUS.md
  CONTRIBUTING.md
  LICENSE
  .gitignore
  scripts/
    install-codex.sh
    validate-codex-skill.mjs
  examples/
    README.md
    product-service-intake.md
    codex-tooling-workflow.md
    multiagent-dev-pm-csv-import.md
    ui-ux-product-polish-dashboard.md
  tests/
    prompts.md
    forward-test-results.md
  project-start/
    SKILL.md
    agents/
      openai.yaml
    references/
      question-patterns.md
      persona-journey-contracts.md
      project-context-files.md
      handoff-to-multiagent.md
  multiagent-dev-pm/
    SKILL.md
    agents/
      openai.yaml
    references/
      task-contract.md
      worker-report.md
      pm-review.md
      workflow-states.md
  ui-ux-product-polish/
    SKILL.md
    agents/
      openai.yaml
    references/
      ui-review-checklist.md
      accessibility-baseline.md
      product-quality-gate.md
```

## Status

This is a first-draft public version. Each included skill has recorded forward-test coverage, and future revisions should keep tightening behavior based on where fresh Codex sessions hesitate or overreach.
