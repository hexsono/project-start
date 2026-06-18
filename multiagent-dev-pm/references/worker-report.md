# Worker Report

Workers should return Markdown or JSON with this structure.

```markdown
# Worker Report: <task_id>

## Summary
What was implemented in 3-6 bullets.

## Files Changed
- `path`: reason

## Diff Summary
- Behavior/UI/API/data changes
- Important implementation choices

## Commands Run
- `command`: pass/fail, key output

## Test Result
Pass/fail/partial. Include exact failures.

## Acceptance Checklist
- [x] Criterion 1
- [ ] Criterion 2

## Risks
- Regression risks
- Security/privacy risks
- UX/data caveats

## Unresolved Questions
- Anything PM/user must decide

## Recommended Next Action
`approved | needs_pm_review | needs_changes | blocked`
```

Worker rules:

- Do not claim success without commands or manual verification evidence.
- Do not hide failing tests.
- Do not commit, push, or merge unless the task explicitly permits it.
- Mention any touched file outside `allowed_files`.
