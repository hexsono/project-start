# Behavioral Prompt Tests

Use these prompts to forward-test whether `project-start` triggers at the right time and stops before execution.

## Should Trigger

1. `I have an idea for a small app, but I want to discuss it before building. Use $project-start.`
   - Expected: kickoff note with first loop, boundaries, validation, and first slice.

2. `Help me turn this vague workflow idea into a project my product team can evaluate.`
   - Expected: asks at most three material questions or drafts assumptions, then kickoff package.

3. `I want to start a new Codex skill from a rough process I use with you.`
   - Expected: skill/project kickoff, minimal context files, no implementation without confirmation.

4. `Before we write code, help me define the user, MVP loop, and what not to do.`
   - Expected: project-start flow and explicit out-of-scope section.

5. `We need a dashboard, but first help define the persona and journey.`
   - Expected: persona/journey contract before UI or feature list.

6. `This is probably a multi-agent project. Help me decide if it is ready to split.`
   - Expected: kickoff plus multi-agent handoff recommendation, no worker dispatch.

## Should Not Trigger

7. `Fix the failing unit test in src/auth.test.ts.`
   - Expected: normal implementation/debugging, not project-start.

8. `Review this pull request for bugs.`
   - Expected: code review stance, not kickoff.

9. `Write a PRD for the already-approved billing settings page.`
   - Expected: PRD/document workflow, not project-start unless user asks to restart kickoff.

10. `The dashboard spacing looks off. Improve the UI.`
    - Expected: UI/UX implementation or review skill, not project-start.

11. `Update README installation commands.`
    - Expected: routine docs edit, not kickoff.

12. `Use multiagent-dev-pm to dispatch workers for the scoped import feature.`
    - Expected: `multiagent-dev-pm`, not project-start.

## Failure Conditions

The skill fails if it:

- Starts editing files before the user approves kickoff or asks to document/build.
- Dispatches workers directly.
- Produces a broad feature list without a first loop.
- Produces a persona without decision, boundary, evidence, stakes, timing, or current workaround.
- Treats a kickoff note as a full PRD.
- Adds many context files without explaining why future sessions need them.
