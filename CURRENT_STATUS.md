# Current Status

Updated: 2026-06-18

## Project Definition

`project-start-skill` is an early GitHub-bound Codex skill project.

The skill captures a practical collaboration flow for turning a fuzzy idea into a grounded project kickoff before implementation begins.

## Current Goal

Create the first usable version of `project-start`:

- Explain the project in a human-readable README.
- Define the Codex skill in `project-start/SKILL.md`.
- Add focused references for question patterns, context files, and multi-agent handoff.
- Validate the skill structure or document manual validation if the validator runtime is missing dependencies.

## Design Direction

The skill should not behave like a generic PRD generator.

It should teach Codex to:

- Discuss before building.
- Restate the user's idea in concrete terms.
- Ask only the few questions that materially change the project.
- For product/UI/service projects, define persona, journey map, route/workflow contract, and acceptance checks before implementation.
- Identify the first useful loop.
- Set first-version boundaries.
- Create persistent project context.
- Recommend the next mode: continue discussion, document context, execute after approval, or hand off to `multiagent-dev-pm`.
- Stop at kickoff by default; only move into execution when the user explicitly confirms.

## Next Actions

1. Tighten first-pass skill documentation after critical review.
2. Validate with `quick_validate.py` when PyYAML is available, or perform documented manual validation.
3. Review wording and examples with the user.
4. After approval, commit and eventually push to GitHub.
