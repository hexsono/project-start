# Handoff To Multiagent Dev PM

`project-start` prepares the project. `multiagent-dev-pm` controls execution after the user confirms the kickoff direction or asks to proceed.

## Handoff Trigger

Recommend `multiagent-dev-pm` when most are true:

- The user has approved the objective and first loop.
- The work touches code, product surfaces, or complex documents.
- Tasks can be split into bounded slices.
- At least one slice can be verified independently.
- Worker outputs need review before acceptance.

Recommend direct execution instead when:

- The first slice is small.
- The work requires ongoing product conversation.
- The repo is fragile or dirty.
- The same files would be touched by multiple workers.

Direct execution is still an execution decision. Do not begin editing files from `project-start` unless the user asks to continue beyond kickoff.

## Handoff Package

Pass this structure to `multiagent-dev-pm`:

```text
Execution Handoff

Project:
Project name and repository path.

Objective:
What the project or slice should accomplish.

User / Scenario:
Who the work serves.

First Loop:
The end-to-end flow to prove first.

Deliverables:
Expected files, screens, scripts, docs, tests, or demos.

Boundaries:
In scope, out of scope, protected files, and forbidden operations.

Validation:
Commands, browser checks, screenshots, tests, review steps, or demo criteria.

Worker Suitability:
Which parts are safe to dispatch, which should stay with the PM thread.

First Slice:
The next concrete task.
```

## Worker Contract Seeds

When a worker is appropriate, the PM should create a task contract with:

- `task_id`
- `project`
- `repo_path`
- `role`
- `goal`
- `background`
- `context`
- `allowed_files`
- `forbidden_files`
- `acceptance_criteria`
- `commands_to_run`
- `required_output`
- `risk_level`
- `rollback_plan`

Do not skip review. Worker output is draft until PM inspects diffs, logs, and verification results.
