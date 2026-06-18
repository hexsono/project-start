# Workflow States

Use these states for local queues, dashboards, or PM summaries.

```text
idea
  -> scoped
  -> contracted
  -> queued
  -> running
  -> worker_reported
  -> pm_review
  -> needs_changes | approved | rejected
  -> committed
  -> pushed_by_user
  -> archived
```

State definitions:

- `idea`: User goal exists but lacks boundaries.
- `scoped`: Outcome, user, files, and acceptance criteria are known.
- `contracted`: Task contract is written.
- `queued`: Worker can start but has not started.
- `running`: Worker/session/worktree is active.
- `worker_reported`: Worker returned report/diff/logs.
- `pm_review`: PM is inspecting output.
- `needs_changes`: Worker must revise.
- `approved`: PM recommends commit/merge.
- `rejected`: Output should not be used.
- `committed`: Local commit exists.
- `pushed_by_user`: User pushed or explicitly approved push.
- `archived`: Task is closed and recorded.

Operational notes:

- Keep `running` tasks few until conflict rate is known.
- Never skip `pm_review` for worker output.
- Keep daily summaries separate from task reports.
