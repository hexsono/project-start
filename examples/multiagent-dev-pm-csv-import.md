# Multiagent Dev PM Example: CSV Import Planning

## User Prompt

```text
Use $multiagent-dev-pm to plan adding CSV import with validation and UI feedback to an existing SaaS settings app. Decide whether to use worker agents, write task contracts, review plan, verification plan, and final PM output.
```

## Expected Behavior

Codex should act as the controlling PM / Tech Lead. It should read repo context first, preserve unrelated changes, decide whether worker agents are useful, and produce bounded worker contracts before dispatching any work.

## PM Decision

Use two workers only after orientation confirms clean file boundaries. Do not edit directly yet because CSV parsing, validation, UI feedback, and tests are separable but may touch shared settings state.

If the settings app is tightly coupled or the same files would be edited by both workers, the PM thread should execute directly instead.

## Task Route

1. Worker A: CSV import data flow and validation.
2. Worker B: settings UI feedback and interaction states.
3. PM thread: review both diffs, verify route behavior, run tests/build, and decide merge order.

## Worker A Contract Summary

- Role: backend or feature worker.
- Goal: implement CSV parsing and row-level validation for settings import.
- Allowed files: `src/settings/import/**`, `src/lib/csv/**`, related tests.
- Forbidden files: `.env*`, secrets, production config, auth, deployment files.
- Acceptance: invalid headers, invalid rows, empty files, and oversized files produce structured errors; valid CSV produces previewable import data.
- Commands: typecheck and targeted validation tests.

## Worker B Contract Summary

- Role: frontend UI worker.
- Goal: add import UI feedback for upload, validation errors, preview, success, and retry.
- Allowed files: settings import UI components and tests.
- Forbidden files: global design system, global CSS, auth, config, secrets.
- Acceptance: user can upload CSV, see validation feedback, review row errors, retry, and confirm successful import.
- Commands: typecheck, component tests, and browser smoke if available.

## PM Review Plan

- Confirm each worker stayed within allowed files.
- Inspect diffs before trusting reports.
- Check validation edge cases and user-visible error states.
- Ensure no forbidden files, secrets, or production config changed.
- Mark each output `approved`, `needs_changes`, or `rejected`.
- If no worker diff is available, perform only pre-review and do not mark work approved.

## Verification Plan

- Run typecheck.
- Run targeted CSV validation tests.
- Run UI/component tests.
- Build the app if available.
- Browser-smoke the settings import route on desktop and mobile widths.
- Verify invalid CSV, valid CSV, retry, and success paths.

## Final PM Output Shape

```text
What changed:
- CSV import validation and settings UI feedback.

Why it matters:
- Admins can safely import settings with clear error recovery.

Verification:
- typecheck: pass/fail
- CSV validation tests: pass/fail
- UI tests: pass/fail
- browser smoke: pass/fail

Remaining risks:
- Large-file performance not load-tested.
- Locale-specific CSV variants not covered.
- Backend persistence not covered if outside this slice.

Git state:
- Report uncommitted changes, commits, and whether anything was pushed.
```
