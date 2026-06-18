# Contributing

Thanks for helping improve `project-start`.

This project is a Codex skill pack for project kickoff, multi-agent development PM, and UI/UX product polish. Contributions should keep each skill narrow and composable.

## Good Contributions

- Sharper trigger and non-trigger guidance.
- Better examples of realistic `$project-start` outputs.
- Forward-test prompts that catch over-triggering, premature implementation, shallow personas, or bad multi-agent handoff.
- Improvements to Codex install and validation scripts.
- Clearer persona/journey contract guidance.
- Safer multi-agent task contracts, worker reports, and PM review patterns.
- Better UI/UX critique, accessibility, responsive, and anti-generic-dashboard guidance.

## Avoid

- Adding support for non-Codex agent systems before the Codex path is stable.
- Turning the skill into a generic PRD generator.
- Making `project-start` dispatch workers directly.
- Making `ui-ux-product-polish` a brand/style-only skill.
- Adding large templates that encourage file sprawl.
- Including private paths, customer data, credentials, or organization-specific process details.

## Validation

Run:

```bash
node scripts/validate-codex-skill.mjs
```

Then review `tests/prompts.md` and, when behavior changes, add or update a forward-test note in `tests/forward-test-results.md`.

## License

By contributing, you agree that your contribution is licensed under the Apache License 2.0.
