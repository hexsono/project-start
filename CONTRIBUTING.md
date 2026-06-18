# Contributing

Thanks for helping improve `project-start`.

This project is a Codex skill for turning early-stage ideas into initial project kickoff packages. Contributions should keep that scope narrow: discuss first, define the first useful loop, set boundaries, and stop before implementation unless the user explicitly asks to proceed.

## Good Contributions

- Sharper trigger and non-trigger guidance.
- Better examples of realistic `$project-start` outputs.
- Forward-test prompts that catch over-triggering, premature implementation, shallow personas, or bad multi-agent handoff.
- Improvements to Codex install and validation scripts.
- Clearer persona/journey contract guidance.

## Avoid

- Adding support for non-Codex agent systems before the Codex path is stable.
- Turning the skill into a generic PRD generator.
- Making it dispatch workers directly.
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
