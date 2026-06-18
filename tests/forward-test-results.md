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
