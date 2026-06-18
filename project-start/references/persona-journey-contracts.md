# Persona And Journey Contracts

Use this reference when a project affects a product experience, page, workflow, service process, notification, report, dashboard, or user-facing decision.

The goal is not to create a decorative persona. The goal is to make sure the project carries a real user from a real situation to a verified next action.

## Core Pattern

Use this sequence before broad UI work:

```text
Persona
-> Journey Map
-> Route / Workflow Contract
-> Acceptance Contract
-> First UI / Workflow Slice
```

This prevents a project from becoming:

- A collection of disconnected screens.
- A generic dashboard.
- A feature list with no decision path.
- A visually polished UI with no evidence that it helps the user act.

## Persona

Capture only what changes product decisions:

```text
Persona

Role:
The user's job or responsibility.

Context:
When they use this product or workflow.

Goal:
The decision, task, or outcome they need.

Pain:
What makes the current situation hard.

Boundary:
What they are allowed to see, decide, edit, approve, or trigger.

Decision:
The decision they must make or action they must take.

Evidence Needed:
What source, status, calculation, review, or proof they need before acting.

Failure Consequence:
What goes wrong if the product gives the wrong signal or hides the wrong detail.

Current Workaround:
What they use today instead of this product or workflow.

Frequency / Timing:
How often this happens and whether it is urgent, periodic, or exception-driven.
```

For business products, authority and permission boundaries matter as much as motivation.

## Weak Vs Strong Persona

Weak:

```text
Persona: Product manager who wants to organize ideas.
Goal: Make projects clearer.
Pain: Ideas are messy.
```

Strong:

```text
Role:
Product lead responsible for deciding whether scattered stakeholder ideas become funded projects.

Context:
Runs weekly intake review with design and engineering, often before there is a PRD.

Decision:
Decide whether an idea is ready for discovery, should be narrowed to an MVP loop, or should be dropped.

Evidence Needed:
Target user, first loop, value signal, known constraints, and engineering risk.

Failure Consequence:
If the kickoff is vague, the team creates a polished plan for the wrong problem or starts implementation too early.

Current Workaround:
Long chat threads, fragmented notes, and ad hoc PRD templates.

Boundary:
Can approve discovery and kickoff docs, but cannot commit engineering capacity without review.
```

Strong personas include authority, evidence, stakes, timing, and current workaround. They do not stop at demographics or generic motivation.

## Journey Map

Use a compact table:

```text
| Stage | User Question | System Answer | Route / Step |
| --- | --- | --- | --- |
| Discover | What changed or needs attention? | Show the most relevant confirmed signal. | Homepage / dashboard |
| Inspect | Does this apply to me? | Show scope, rules, and evidence. | Detail page |
| Act | What should I do next? | Offer the next business action. | Form, export, workflow, handoff |
| Verify | Can I trust or share this? | Show source, status, version, owner, or review. | Evidence panel / log |
```

Do not overfill the map. It should clarify the user's movement, not document every feature.

## Route Or Workflow Contract

For software products, describe routes. For offline/service/process projects, describe workflow steps.

```text
Entry:
Where the user starts and why.

Core Task:
What they do to complete the first loop.

Evidence / Trust:
What confirms the result is reliable enough.

Exit:
Where the user goes next: detail, export, approval, notification, handoff, report, or follow-up task.

Forbidden Leakage:
Internal concepts, raw logs, unfinished AI output, secret config, or operational details that should not appear to this user.
```

## Acceptance Contract

Turn the journey into checks:

- Given this user role, only appropriate content and actions are visible.
- Given the entry route or starting step, the user can reach the core task.
- Given a result, the user can verify source, owner, evidence, calculation basis, or review status when relevant.
- Given an incomplete or draft output, the UI labels it as draft, assumption, preview, or unreviewed.
- Given the next action, the page or workflow provides a clear route to continue.
- For UI work, desktop and mobile layouts do not block the core task.

Avoid vague checks such as "looks good", "easy to use", or "AI works."

## First Slice Rule

After the contract is clear, implement or document the smallest slice that carries the user through the journey.

Good slices:

- Dashboard signal -> detail -> evidence -> next action.
- Subscription settings -> preview -> detail verification.
- Select item -> compare -> inspect difference -> return to source.
- Import data -> validate fields -> calculate -> export with assumptions.

Weak slices:

- Make the homepage nicer.
- Add all screens.
- Build the whole dashboard.
- Create generic AI tools.

## Review Lens

Before accepting a UI or workflow slice, ask:

- Can the target user tell what changed or what needs attention?
- Can they tell whether it applies to them?
- Is the next action specific?
- Is evidence, source, status, or review visible when trust matters?
- Are internal mechanics hidden from users who should not see them?
- Does the flow still work on the smallest relevant viewport or operational setting?
