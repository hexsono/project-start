# Product Quality Gate

Use this reference for material product UI changes: homepages, dashboards, detail pages, reports, calculators, onboarding, forms, and AI/agent entry surfaces.

This is not a visual style to copy. It is a working discipline: shape, distill, critique, audit, layout, typeset, and polish.

## Core Workflow

1. **Shape before code**
   - State the one primary user action.
   - State the user's context, pressure, and decision.
   - State the visual register: product UI, not landing page, not AI control room.
   - Ask for confirmation when the direction is new or controversial.

2. **Distill before decoration**
   - Remove duplicate summaries, repeated cards, filler metrics, and explanatory copy that does not help the immediate decision.
   - Hide secondary abilities behind contextual entry points.
   - Keep only content the user needs in the first 10 seconds.

3. **Critique before claiming done**
   - Inspect the screenshot as the target user.
   - Ask: would this user trust this as a daily work surface?
   - Ask: would someone immediately say this looks AI-generated?
   - Name the top issue honestly before iterating.

4. **Polish after the shape is right**
   - Align with the existing design system and component vocabulary.
   - Fix spacing, type, hierarchy, states, responsiveness, and copy.
   - Do not polish a wrong information architecture.

## Refuse-And-Rewrite Patterns

If any of these appear, stop and rewrite before continuing:

- Repeated same-size cards with icon, title, and one sentence.
- Cards inside cards, or a full page made of framed panels.
- Big numeric metrics used to fill space instead of serving a decision.
- Tiny eyebrow labels above every section.
- Multiple equal primary actions.
- Hero-scale headline copy inside an operational tool.
- Thick colored side borders or decorative side stripes.
- Hairline border plus large soft shadow on the same card.
- Over-rounded cards, inputs, and panels.
- Decorative gradients, glass, glows, or texture that do not clarify state.
- Copy explaining platform capabilities instead of helping the current task.
- Internal concepts on customer/user-facing pages: raw prompts, queues, dispatch logs, task JSON, or unreviewed agent internals.

## Layout Rules

- Prefer one strong work surface over several equal dashboard sections.
- Use spacing and typography before adding another bordered container.
- Use a consistent spacing scale.
- Product UI type should use a fixed rem scale, not viewport-scaled headings.
- Status colors must mean consistent things.
- Keep secondary capability reachable but not competing with the primary task.

## First-Screen Contract

The first screen of an operational product surface should not be a complete product map.

It should contain:

- The user's current scope, compactly.
- The single most important state, change, or decision.
- A clear next action.
- A quiet way to search, ask, or filter when relevant.
- A small path to secondary capabilities.

It should not contain:

- All product modules.
- All analytics.
- Empty status numbers.
- Explanations of why the platform exists.

## Critique Checklist

- Primary action: is there exactly one?
- First 10 seconds: what does the user learn or decide?
- Cognitive load: how many separate things compete above the fold?
- Evidence: is source, date, or review status available where a claim is made?
- Scope: is user/account/project scope visible but not dominant?
- Visual hierarchy: does the eye know where to land first, second, third?
- AI tells: are there repeated cards, filler metrics, decorative gradients, or generic SaaS patterns?
- Responsiveness: does the narrow viewport avoid horizontal scroll and text clipping?

## Verification Standard

Run typecheck for code changes, but never treat it as design validation.

For meaningful UI work:

- Capture at least one desktop screenshot when feasible.
- Check a narrow viewport when feasible.
- Inspect the screenshot manually.
- If the screenshot feels ugly, cluttered, or generic, iterate before reporting completion.
- Report the remaining visual concern honestly.
