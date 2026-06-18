# PM Review

Use this structure when reviewing worker output.

```json
{
  "review_status": "approved | needs_changes | rejected",
  "merge_risk": "low | medium | high",
  "acceptance_result": "Pass/fail/partial summary",
  "files_to_inspect": ["path/to/file"],
  "problems_found": [
    {
      "severity": "high | medium | low",
      "file": "path",
      "issue": "What is wrong",
      "required_change": "What should happen"
    }
  ],
  "security_concerns": [],
  "regression_risks": [],
  "suggested_followup_tasks": [],
  "final_recommendation": "Commit locally | request changes | discard | wait for user"
}
```

Review checklist:

- Did the worker stay inside allowed files?
- Did it avoid forbidden files and secrets?
- Does the diff satisfy acceptance criteria?
- Are tests meaningful for the risk level?
- Does the user-visible route/API actually work?
- Are mocks, assumptions, and generated content labeled?
- Is the merge order safe relative to other active work?
