# Task Contract

Use this format when dispatching a worker agent. Keep each task independently reviewable.

```json
{
  "task_id": "project-area-001",
  "project": "project-name",
  "repo_path": "<repo_path>",
  "worktree_path": "<worktree_path_or_empty>",
  "branch": "codex/task-branch",
  "role": "frontend-worker | backend-worker | test-worker | docs-worker | research-worker",
  "priority": "high | medium | low",
  "goal": "One sentence outcome.",
  "background": "Why this matters and what the user wants.",
  "context": {
    "user_role": "Who benefits",
    "entry_route": "Route/page/API/command involved",
    "existing_patterns": ["Files or patterns to follow"],
    "non_goals": ["What not to change"]
  },
  "allowed_files": ["src/feature/**", "tests/feature/**"],
  "forbidden_files": [".env*", "secrets/**", "production config"],
  "acceptance_criteria": [
    "Given X, when Y, then Z.",
    "No forbidden files are modified."
  ],
  "commands_to_run": ["npm run typecheck", "npm test -- feature"],
  "required_output": [
    "summary",
    "files_changed",
    "diff_summary",
    "commands_run",
    "test_result",
    "risks",
    "recommended_next_action"
  ],
  "risk_level": "low | medium | high",
  "dependencies": [],
  "rollback_plan": "Discard branch/worktree or revert commit."
}
```

Rules:

- One task contract should map to one reviewable diff.
- `allowed_files` must be narrower than the whole repo.
- `forbidden_files` must include secrets and production config by default.
- Acceptance criteria must be testable, not aesthetic wishes.
- If the worker needs a mock, label it clearly as mock/demo.
