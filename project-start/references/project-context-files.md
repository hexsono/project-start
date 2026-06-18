# Project Context Files

Create persistent files only when they help future sessions resume the project.

## Minimal Continuing Project

Use this set for a small project, skill, demo, or tool:

```text
README.md
CURRENT_STATUS.md
```

`README.md` should explain:

- What the project is.
- Who it is for.
- How to use or run it.
- What the first version includes.

`CURRENT_STATUS.md` should explain:

- Current project state.
- What has been decided.
- What is in progress.
- Next actions.
- Known risks or open questions.

## Product Or Platform Project

Use this set when the work will continue across sessions, people, or modules:

```text
README.md
CURRENT_STATUS.md
PROJECT_OVERVIEW.md
REQUIREMENTS_BASELINE.md
PERSONA_JOURNEY.md
MODULE_INDEX.md
SPRINT_BACKLOG.md
```

`PROJECT_OVERVIEW.md` should map the system, directories, users, major flows, and entry points.

`REQUIREMENTS_BASELINE.md` should record the current product understanding:

- User groups.
- Main journey.
- Business rules.
- Scope boundaries.
- Evidence, permissions, or governance requirements.

`PERSONA_JOURNEY.md` should record the experience contract:

- Persona and role boundary.
- Journey stages.
- User questions and system answers.
- Route or workflow contract.
- Acceptance checks.
- First UI or workflow slice.

`MODULE_INDEX.md` should help future agents find code:

- Routes or screens.
- Modules and services.
- Data models.
- Tests and scripts.
- Known fragile areas.

`SPRINT_BACKLOG.md` should contain executable slices:

- Task name.
- Goal.
- Allowed surface.
- Acceptance criteria.
- Verification.

## Multi-Agent Project

Add task-state folders when multiple Codex threads or workers will contribute:

```text
tasks/
reports/
reviews/
logs/
diffs/
```

Keep these folders project-local. Do not include secrets, private credentials, browser data, or unrelated personal files.

## File Creation Rule

Start small. Add more context files only when the project has enough complexity to justify them.
