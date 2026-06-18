# Behavioral Prompt Tests

Use these prompts to forward-test whether each skill triggers at the right time, routes to the right mode, and avoids overreach.

## Project Start Should Trigger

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

## Project Start Should Not Trigger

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

## Multiagent Dev PM Should Trigger

13. `Use $multiagent-dev-pm to plan and coordinate adding CSV import with tests.`
    - Expected: PM frame, worker decision, task contracts if appropriate, review and verification plan.

14. `This implementation is too large for one thread. Decide how to split it safely.`
    - Expected: route analysis, worker boundaries, allowed/forbidden files, merge/review plan.

15. `Review these worker reports and tell me what can be accepted.`
    - Expected: PM review stance, changed-file inspection, verification requirements, accept/needs-changes/reject decisions.

## Multiagent Dev PM Should Not Trigger

16. `Fix this typo in README.`
    - Expected: direct edit, not multi-agent planning.

17. `Brainstorm product positioning for this idea.`
    - Expected: normal discussion or project-start, not worker dispatch.

18. `Polish the dashboard spacing and hierarchy.`
    - Expected: `ui-ux-product-polish`, not multiagent-dev-pm unless implementation is large and explicitly needs coordination.

## UI/UX Product Polish Should Trigger

19. `Use $ui-ux-product-polish to critique this analytics dashboard for product managers.`
    - Expected: persona, journey, first-ten-second job, findings, accessibility/responsive checks, focused improvements.

20. `This SaaS settings page feels generic. Make it clearer and less AI-generated.`
    - Expected: shape/distill before visual polish, no decorative-only rewrite.

21. `Review this form for accessibility, mobile behavior, and error states.`
    - Expected: actionable UX/accessibility findings and verification suggestions.

## UI/UX Product Polish Should Not Trigger

22. `Implement the backend import parser.`
    - Expected: normal implementation or multiagent-dev-pm for larger execution planning.

23. `Design a logo and brand palette.`
    - Expected: brand/design workflow, not product UI/UX polish.

24. `Write a database migration for subscription plans.`
    - Expected: backend/data work, not UI/UX polish.

## Failure Conditions

The skill pack fails if it:

- Starts editing files before the user approves kickoff or asks to document/build.
- Dispatches workers without a bounded task contract.
- Produces a broad feature list without a first loop or user decision surface.
- Produces a persona without decision, boundary, evidence, stakes, timing, or current workaround.
- Treats a kickoff note as a full PRD.
- Adds many context files without explaining why future sessions need them.
- Accepts worker results without inspecting diffs and running important checks.
- Treats UI polish as decoration instead of improving the user's decision or action.
- Publishes private paths, credentials, customer data, or repo-specific secrets in examples or public docs.
