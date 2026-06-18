# Example: Internal Codex Workflow Kit

## User Prompt

```text
Use $project-start. I want to start an internal Codex workflow kit for our team. The idea is to standardize how we take a vague engineering request, capture context, decide whether it needs one thread or several workers, and leave future sessions enough state to resume. Please help shape the kickoff, not implement it yet.
```

## Expected Project-Start Behavior

The assistant should treat this as a Codex/tooling and internal workflow project. It should inspect existing context if running inside a repo, then draft a kickoff package around continuity, context files, and execution mode. Because the user explicitly says not to implement yet, the assistant should stop before creating files.

The assistant should recommend a multi-agent handoff only as the next execution mode after approval, because the workflow has separable documentation, examples, validation, and review slices.

```text
I will treat this as an internal workflow kit for Codex-assisted engineering work, not as a product UI.

Assumptions I am making:
- The first audience is engineers or team leads starting Codex sessions.
- The kit should work in ordinary repositories without depending on private tooling.
- The first version should produce reusable context and handoff conventions before automating anything.

Project Start Note

Objective:
Create an internal Codex workflow kit that helps a team turn vague engineering requests into clear kickoff context, choose the right execution mode, and preserve enough project state for future Codex sessions to resume safely.

User / Scenario:
An engineer, tech lead, or team operator starts a Codex session with an underspecified engineering request. They need a repeatable way to capture context, protect existing work, decide whether the task is a single-thread job or a multi-agent effort, and leave a useful trail for the next session.

First Loop:
User brings a vague request -> Codex reads minimum repo context -> Codex restates the objective, boundaries, risks, and first slice -> Codex recommends context files and execution mode -> user approves -> Codex creates or updates the smallest useful context files or prepares a multi-agent handoff.

Persona / Journey:
Not a customer-facing product flow. The relevant experience contract is an internal workflow contract for Codex users and maintainers.

In Scope:
- A kickoff workflow for vague or early-stage engineering requests.
- Rules for minimal repo inspection before planning.
- Context file recommendations for continuing work.
- A decision rule for discussion, direct execution, or multi-agent handoff.
- Public, generic examples and test prompts.
- A handoff shape that can be reviewed before workers are dispatched.

Out of Scope:
- Automatically dispatching workers.
- Replacing human review of diffs, tests, screenshots, or reports.
- Private repository conventions, credentials, or organization-specific paths.
- Full project management, sprint planning, or long-form PRD generation.
- CI, deployment automation, or production operations.

Deliverables:
- README.md explaining the workflow kit and when to use it.
- CURRENT_STATUS.md recording current state, decisions, risks, and next actions.
- PROJECT_OVERVIEW.md mapping the workflow, files, and intended users.
- REQUIREMENTS_BASELINE.md capturing the current behavior contract.
- SPRINT_BACKLOG.md listing executable slices with acceptance criteria.
- examples/ showing realistic user prompts and expected outputs.
- tests/prompts.md with trigger and non-trigger prompts.

Validation:
- A new Codex session can read the context files and understand the objective, current status, boundaries, and next slice.
- The workflow clearly stops before execution unless the user approves.
- Multi-agent work is recommended only when slices can be bounded by files, acceptance criteria, and verification.
- Example prompts do not mention private repositories, people, credentials, or local paths.
- Test prompts cover both triggering and non-triggering cases.

Context Files:
Recommended starting set:
- README.md: public overview, install/use guidance, non-use cases, and example behavior.
- CURRENT_STATUS.md: active state, decisions, next actions, risks, and open questions.

Recommended as the project grows:
- PROJECT_OVERVIEW.md: workflow map, directory map, and ownership boundaries.
- REQUIREMENTS_BASELINE.md: behavior contract for kickoff, context creation, and stopping rules.
- SPRINT_BACKLOG.md: bounded executable slices for documentation, examples, validation, and review.
- examples/README.md: index of realistic simulated outputs.
- tests/prompts.md: behavioral prompts for forward testing.

Execution Mode:
Prepare multi-agent handoff after approval. This is appropriate because the work can be split into independent documentation, example, validation, and review slices, and worker output should be reviewed before acceptance.

Execution Handoff

Project:
Internal Codex workflow kit in a generic repository.

Objective:
Create and validate public-facing workflow documentation and examples that help Codex start projects responsibly before execution.

User / Scenario:
Engineers and team leads use the kit when a request is too vague for immediate implementation but concrete enough to shape into a first loop, boundaries, context files, and execution mode.

First Loop:
Vague request -> minimal repo context read -> kickoff note -> context file recommendation -> execution mode recommendation -> user approval before file edits or worker dispatch.

Deliverables:
- Context docs for purpose, status, overview, and requirements.
- Example simulations for product-facing and internal workflow starts.
- Behavioral prompts for trigger and stop-condition testing.
- Review notes after inspecting worker diffs and outputs.

Boundaries:
In scope: docs, examples, prompt tests, and reviewable handoff contracts.
Out of scope: production automation, private organization details, credentials, dispatching workers without approval, or modifying unrelated repository files.
Protected files: license files, generated artifacts, unrelated source files, and any user-owned changes not part of the approved slice.
Forbidden operations: destructive Git commands, overwriting user changes, publishing private paths or secrets, or claiming execution happened before verification.

Validation:
- Markdown examples are readable and simulate actual assistant output.
- Context files are sufficient for a new Codex thread to resume.
- Each worker slice has allowed files, forbidden files, acceptance criteria, commands to run, and required output.
- PM thread reviews diffs and verification before accepting any worker result.

Worker Suitability:
Safe to dispatch:
- Example authoring under examples/.
- Behavioral prompt expansion under tests/.
- Context documentation drafts in approved docs.

Keep with PM thread:
- Final consistency review.
- Decisions about skill behavior and stopping rules.
- Any changes to core skill instructions.

First Slice:
Create examples that simulate real project-start outputs, then review them against the behavior contract before changing core instructions.
```

## Why It Stops Before Execution

The user explicitly asked to shape the kickoff and not implement yet. The expected response recommends context files and a multi-agent handoff package, but it does not create those files or invoke `multiagent-dev-pm` until the user confirms the kickoff direction and asks to proceed.
