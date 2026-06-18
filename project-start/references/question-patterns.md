# Question Patterns

Use these patterns to ask fewer, sharper questions during project kickoff.

## If The Idea Is Very Rough

Ask one question:

```text
Who is this mainly for, and what should they be able to do in the first useful version?
```

If the user hesitates, offer options:

```text
Is this mainly for internal operations, external customers, product teams, developers, or your own workflow?
```

## If The Project Is Too Broad

Narrow to a first loop:

```text
For version one, which single flow should work end to end?
```

Good first-loop shape:

```text
User starts with X -> takes Y action -> sees Z result -> we can verify it by W.
```

## If The User Wants To Build Immediately

Ask only what prevents safe execution:

```text
Before I start, what must be preserved or avoided in this first version?
```

Then produce a short kickoff note and ask for explicit confirmation before edits, handoff, or implementation.

## If The User Is A Product Person

Focus on use, value, scope, and handoff:

```text
Who uses it?
What decision or task does it help them complete?
What does the first version prove?
What should design or engineering not assume yet?
```

## If The User Is Starting A Codex Project

Focus on continuity:

```text
Should this become a continuing project with README/CURRENT_STATUS files, or is this a one-off task?
```

## If Multi-Agent Work Might Help

Do not start with "how many agents." Start with boundaries:

```text
Can this be split into independent slices with separate files, clear acceptance criteria, and separate verification?
```

If yes, prepare a handoff to `multiagent-dev-pm`.
