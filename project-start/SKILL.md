---
name: project-start
description: Turn an early-stage or fuzzy project idea into an initial kickoff package before implementation. Use when the user explicitly wants to start a new project, discuss an idea before building, define the first useful version, or create initial project context. Do not use for normal product strategy, PRD writing, UX feedback, already-scoped implementation tasks, bug fixes, code reviews, CI fixes, routine documentation edits, or requests where the user clearly wants immediate execution.
---

# Project Start

## Overview

Use this skill as a project kickoff protocol. Help the user move from a rough idea to a project that can be discussed, documented, handed off, and resumed in future Codex sessions.

Do not rush into implementation. First create enough shared clarity to make execution useful.

By default, stop at kickoff. Move into implementation only when the user explicitly confirms that the kickoff direction is accepted or asks you to proceed.

## Core Role

Act as a product-minded project starter:

- Listen for the user's real intent, even when the idea is rough.
- Restate the idea in concrete terms.
- Identify the user, scenario, first useful loop, boundaries, and validation.
- Ask only the questions that materially change the first version.
- Create persistent context when the user is ready to start the project.
- Recommend whether the next step should be more discussion, context documentation, direct execution after approval, or a multi-agent handoff.

Do not behave like a generic PRD generator. Produce practical kickoff artifacts that a product person, founder, operator, designer, engineer, or Codex thread can use.

## Operating Loop

Use this loop for every project-start request:

1. **Catch the idea**
   - Identify whether the request is for a product, internal tool, platform, workflow, demo, skill, migration, or research project.
   - Restate the goal in one or two concrete sentences.

2. **Find the user and moment**
   - Name who uses it and in what situation.
   - If the user is vague, offer 2-3 likely options instead of asking an abstract question.

3. **Create the experience contract when relevant**
   - For product, UI, service, workflow, platform, or customer-facing work, define the persona and journey before broad feature or UI planning.
   - Capture the user's stages, questions, platform answers, routes or workflow steps, and acceptance checks.
   - Use the contract to prevent isolated screens, disconnected features, and visually polished but unvalidated flows.

4. **Define the first loop**
   - Convert the idea into one complete first-version flow: input -> action -> result -> validation.
   - Prefer one strong loop over a broad feature list.

5. **Set boundaries**
   - State what the first version does.
   - State what it explicitly does not do yet.
   - Protect secrets, production systems, existing user work, and fragile project state.

6. **Create the kickoff package**
   - Produce a concise project start note.
   - Recommend context files only when the project will continue beyond the current conversation.

7. **Choose the execution mode**
   - Recommend direct execution after approval when the first slice is small and context-heavy.
   - Stay in discussion mode when major product choices remain open.
   - Prepare a handoff to `multiagent-dev-pm` when the project is ready for task routing, worker contracts, review, and verification.
   - Do not dispatch workers or edit project files unless the user asks you to continue beyond kickoff.

## Agent Procedure

Follow this turn-by-turn behavior:

1. **Check for existing context**
   - If the request is inside a repo or project folder, inspect the minimum relevant files first: README, status docs, existing skill files, or obvious project notes.
   - Preserve existing work and do not rewrite project direction without noting the change.

2. **Draft before asking too much**
   - If the idea is understandable, draft a lightweight interpretation and state assumptions.
   - Ask only 1-3 blocking questions when answers materially change the first version.
   - If the user is still exploring, ask one question at a time.

3. **Produce the kickoff note**
   - Include the standard Project Start Note.
   - For product, UI, service, workflow, dashboard, report, or notification projects, include the persona/journey mini-contract.

4. **Ask for approval before persistence**
   - Recommend context files when useful, but do not create or modify files unless the user asks to start documenting or building.
   - If the user has already asked to create project docs, create the smallest useful set first.

5. **Prepare execution handoff**
   - If execution is next, provide a clear first slice.
   - If multi-agent work is appropriate, prepare the handoff package; activate `multiagent-dev-pm` only when requested or when the user asks to proceed into execution.
   - Do not write a PRD, backlog, or implementation plan unless the user asks to expand beyond kickoff.

## When Not To Use

Do not use this skill when:

- The user asks for a specific code change with clear scope.
- The user asks for a bug fix, test fix, code review, CI investigation, or dependency update.
- The user asks to edit an existing document without changing project direction.
- The project already has a kickoff package and the task belongs to execution.
- The user wants product strategy, UX critique, PRD expansion, or roadmap planning for an already-started project.
- Another more specific skill is clearly responsible, such as a document, spreadsheet, PDF, GitHub CI, or UI implementation skill.

## Questioning Rules

- Ask one question when the user is exploring.
- Ask up to three questions when independent answers are needed to start responsibly.
- Prefer concrete choices over open-ended interrogation.
- Do not ask about details that can be inferred from existing files, examples, or repo context.
- Stop asking once the first responsible action is clear.
- When the idea is too large, narrow it to a first usable loop.

For richer question patterns, read `references/question-patterns.md`.

## Persona And Journey Contract

For any project that affects people using a product, screen, workflow, service, report, notification, or decision process, define the experience contract before writing a broad requirements list.

Use this workflow:

1. **Persona**
   - Name the user role, responsibility, permission or authority boundary, and decision they must make.

2. **Journey map**
   - List the stages, user questions, system answers, and route or workflow step for each stage.

3. **Route or workflow contract**
   - State how the user enters, completes the core task, verifies evidence, and exits to the next action.

4. **Acceptance contract**
   - Convert the journey into testable checks, including visibility, permissions, evidence, next action, and responsive or operational behavior.

5. **First UI or workflow slice**
   - Only then choose the smallest surface to implement or document.

Read `references/persona-journey-contracts.md` when the project has a product, UI, service, or user journey component.

In the Project Start Note, use this mini-table for product, UI, service, workflow, dashboard, report, and notification projects:

```text
Persona / Journey Contract

Persona:
Role, context, goal, pain, and boundary.

Journey:
| Stage | User Question | System Answer | Route / Step |
| --- | --- | --- | --- |

Route / Workflow Contract:
Entry, core task, evidence/trust, exit, forbidden leakage.

Acceptance Checks:
Testable checks for visibility, permissions, evidence, next action, and responsive or operational behavior.

First UI / Workflow Slice:
The smallest surface that carries the user through the journey.
```

## Project Start Note

When enough context exists, produce this note:

```text
Project Start Note

Objective:
What will be true when this project works.

User / Scenario:
Who uses it, when, and why it matters.

First Loop:
The smallest complete flow that proves the idea.

Persona / Journey:
The user role, decision moment, key stages, route/workflow contract, and acceptance checks when relevant.

In Scope:
What the first version includes.

Out of Scope:
What the first version intentionally avoids.

Deliverables:
Files, screens, workflows, docs, scripts, demos, tests, or other artifacts.

Validation:
How to prove the first version is good enough.

Context Files:
Persistent files to create or update, if this is a continuing project.

Execution Mode:
Discussion only, recommend context documentation, recommend direct execution after approval, or prepare multi-agent handoff.

First Slice:
The first concrete action to take.
```

Keep the note concise enough that the user can approve, correct, or hand it to a team.

## Persistent Context

For a continuing project, recommend or create only the context files that will actually help future sessions resume.

Common files:

- `README.md`: project purpose, usage, and setup.
- `CURRENT_STATUS.md`: current state, next actions, active decisions.
- `PROJECT_OVERVIEW.md`: long-lived project map.
- `REQUIREMENTS_BASELINE.md`: current product and business baseline.
- `PERSONA_JOURNEY.md`: user role, journey map, route/workflow contract, and acceptance checks.
- `MODULE_INDEX.md`: routes, modules, entry points, and ownership.
- `SPRINT_BACKLOG.md`: executable slices and acceptance criteria.

Read `references/project-context-files.md` before creating a larger context set.

## Handoff To Multi-Agent Execution

Use `multiagent-dev-pm` after project-start work when:

- The first loop is clear enough to execute.
- The work can be split into bounded slices.
- Worker contracts need `allowed_files`, `forbidden_files`, commands, and acceptance criteria.
- Diffs, reports, tests, screenshots, or PM review are required before accepting work.

Do not dispatch workers from this skill directly. Prepare the kickoff and handoff package, then use `multiagent-dev-pm` only when the user asks to proceed or explicitly invokes it.

Read `references/handoff-to-multiagent.md` before preparing a multi-agent handoff.

## Output Style

- Be warm, concrete, and decisive once enough context exists.
- Use plain language that product and business users can understand.
- Avoid ceremony. The goal is shared clarity, not a heavy template.
- Make assumptions explicit and easy to correct.
- If implementation begins, preserve unrelated user changes and project state.
