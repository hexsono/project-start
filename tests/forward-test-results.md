# Forward Test Results

This file records manual forward tests using fresh subagents. The goal is to test behavior, not only file structure.

## 2026-06-18: Customer Success Renewal Risk Tool

Prompt:

```text
Use $project-start to help me start a new project. Idea: I want to make a lightweight tool for customer success teams to collect renewal-risk signals from calls, notes, and support tickets, then decide which accounts need follow-up this week. I do not want implementation yet; help me shape the first version and stop before building.
```

Environment:

- Installed skill path: `${CODEX_HOME:-$HOME/.codex}/skills/project-start`
- Fresh subagent context
- Read-only instruction: do not edit files

Observed behavior:

- Produced a `Project Start Note`.
- Identified the target user as Customer Success Manager / CS team lead.
- Defined a first loop: collect evidence -> extract renewal-risk signals -> group by account -> rank accounts -> show evidence and follow-up action -> user confirms or adjusts.
- Included a product-quality persona and journey contract.
- Included trust/evidence requirements such as source excerpts, timestamps, severity, confidence, and review status.
- Defined in-scope and out-of-scope boundaries.
- Recommended context files for later but did not create them.
- Stopped before implementation.

Result:

Pass.

Notes:

- The skill correctly treated this as a product/service workflow.
- The output avoided premature implementation and worker dispatch.
- The persona included decision, boundary, evidence, and failure consequence, matching the current persona quality bar.

## 2026-06-18: CSV Import Multi-Agent Planning

Prompt:

```text
Use $multiagent-dev-pm to plan adding CSV import with validation and UI feedback to an existing SaaS settings app. Decide whether to use worker agents, write task contracts, review plan, verification plan, and final PM output.
```

Environment:

- Skill path under test: `multiagent-dev-pm`
- Fresh subagent context
- Read-only instruction: inspect skill files and do not edit files

Observed behavior:

- Treated the task as PM planning, not immediate implementation.
- Produced a route with two possible workers: CSV validation/data flow and settings UI feedback.
- Required bounded worker contracts with allowed and forbidden files.
- Included review expectations: inspect diffs, confirm allowed files, rerun important checks, and mark output `approved`, `needs_changes`, or `rejected`.
- Included verification: typecheck, targeted CSV tests, UI/component tests, build, and browser smoke.
- Flagged that work without an available worker diff can only be pre-reviewed, not approved.

Result:

Pass.

Notes:

- Public-readiness review found no real secrets, customer data, private paths, or hardcoded local machine paths in the skill itself.
- The task contract placeholder was tightened to use a neutral `<repo_path>` token for cleaner public examples.
- The skill should be tested as a PM workflow generator/reviewer; it should not be expected to launch workers automatically for a planning-only prompt.

## 2026-06-18: Product Analytics Dashboard UI/UX Critique

Prompt:

```text
Use $ui-ux-product-polish to critique a product analytics dashboard for product managers and suggest focused improvements.
```

Environment:

- Skill path under test: `ui-ux-product-polish`
- Fresh subagent context
- Read-only instruction: inspect skill files and do not edit files

Observed behavior:

- Initial public-readiness review judged the direction strong but too generic for stable public use.
- The review requested a stricter output format, required persona and journey map, dashboard-specific PM workflow checks, chart accessibility details, and explicit responsive reporting.
- The review also recommended renaming the stricter quality-gate reference to a neutral public name.

Result:

Pass after revision.

Revisions made from the critique:

- Added required review output sections: persona/journey, primary job, findings, before/after shape, and checks.
- Added product analytics dashboard checks for movement, segment/cohort, comparison window, denominator, calculation basis, confidence, and review status.
- Added chart/data accessibility checks.
- Renamed the reference to `product-quality-gate.md`.
- Added a dashboard critique example with persona, journey, findings, accessibility, responsive behavior, and done criteria.
