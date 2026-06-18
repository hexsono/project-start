---
name: ui-ux-product-polish
description: Shape, critique, improve, and verify product UI/UX for web apps, dashboards, internal tools, SaaS workflows, reports, forms, and customer-facing product surfaces. Use when the user asks for UI polish, UX review, product interface critique, responsive layout fixes, accessibility checks, information architecture cleanup, or reducing generic AI-generated dashboard feel. Do not use for backend-only work, pure visual branding, or projects where no user-facing interface changes are involved.
---

# UI/UX Product Polish

Use this skill to make product interfaces clearer, more trustworthy, and less generic. Treat UI as a work surface for a user decision, not a place to decorate features.

## Core Workflow

1. **Read the surface in context**
   - Inspect the page/component, user flow, route, screenshot, or design description.
   - Identify the target user, their pressure, and the decision or action they need.
   - Produce a short persona and journey map when the work affects a product workflow, dashboard, report, form, or onboarding path.

2. **Shape before code**
   - State the one primary job of the screen.
   - State what the user should learn or do in the first 10 seconds.
   - State the visual register: product UI, internal tool, data workspace, report, or customer surface.
   - Ask for confirmation when the direction changes product meaning.

3. **Distill before decoration**
   - Remove duplicate summaries, filler metrics, repeated same-size cards, and explanatory copy that does not help the decision.
   - Hide secondary abilities behind contextual entry points.
   - Keep only the content needed for the immediate job.

4. **Polish after the shape is right**
   - Align with existing components, tokens, routes, and code patterns.
   - Improve spacing, type scale, hierarchy, states, responsiveness, accessibility, and copy.
   - Do not polish a wrong information architecture.

5. **Critique before done**
   - Inspect the result as the target user.
   - Name the top remaining issue honestly.
   - Run typecheck/build/browser checks when code changed and feasible.

## Distill Gate

Before material UI changes to dashboards, homepages, reports, detail pages, forms, onboarding, or AI/agent entry surfaces, answer:

- What is the one job this screen must do?
- What should the user decide or do in the first 10 seconds?
- Which content is necessary for that decision?
- Which content should move behind progressive disclosure?
- Which current elements are decoration, duplication, or internal leakage?

If a screen has more than one primary action, more than four equal-weight choices, repeated summary cards, or multiple competing dashboard sections, simplify information architecture before visual styling.

## Review Pillars

### Required Review Output

For critique/review requests, use this structure:

1. **Persona And Journey**
   - Persona: role, pressure, decision, evidence needed, and failure consequence.
   - Journey: land -> understand -> decide -> act -> verify, adapted to the surface.

2. **Primary Job**
   - One sentence describing what the screen must help the user do.
   - First 10 seconds: what the user should learn, decide, or do.

3. **Findings**
   - Lead with the highest-impact issue.
   - Use severity labels: `High`, `Medium`, or `Low`.
   - For each finding include: issue, user impact, recommended change, and verification.

4. **Before / After Shape**
   - Summarize the current information architecture.
   - Propose the smallest clearer structure.

5. **Checks**
   - Trust/evidence.
   - Accessibility.
   - Responsive behavior.
   - Remaining risk or missing context.

When no screenshot, route, code, or real surface is provided, keep the critique pattern-based and ask for the artifact before making layout-specific claims.

### 1. Insight To Action

Every product screen should quickly answer:

- What changed or needs attention?
- Does it apply to me or my scope?
- What action should I take?
- What evidence or state supports this?
- What can I ignore for now?

Red flags:

- Multiple competing primary actions.
- Important action buried below decorative content.
- Feature directories pretending to be dashboards.
- Empty cards that do not explain what to do next.
- Internal implementation jargon on user-facing pages.

### 2. Trust And Evidence

When the UI presents recommendations, generated text, calculations, risk, or status:

- Show source, timestamp, owner, version, confidence, review status, or calculation basis where relevant.
- Mark AI-generated or draft content as draft until reviewed.
- Provide actionable error and empty states.
- Separate facts from interpretation.
- Keep permission or scope visible but not dominant.

### 3. Quality Craft

Check:

- Stable spacing and hierarchy.
- No nested cards unless the nested surface is a true tool.
- Controls have default, hover, active, disabled, loading, and error states when relevant.
- Long text, tables, and numbers handle overflow.
- Data-heavy screens use readable alignment and scannable density.
- Mobile and desktop layouts preserve the core task.

### 4. Product Analytics Dashboards

For analytics, KPI, experiment, funnel, cohort, retention, or product health dashboards, check:

- The dashboard answers one workflow first: detect movement, diagnose cause, choose action, or report status.
- The top section identifies the most important change, affected segment/cohort, comparison window, and owner or scope.
- Metrics are grouped by product decision path, not by data-source inventory.
- Recommendations include source, freshness, denominator, calculation basis, confidence, and review status when relevant.
- Charts have clear titles, legends, units, date ranges, and annotations for material changes.
- Tables expose the evidence behind summary claims without overwhelming the first screen.
- Empty, stale, loading, permission-limited, and error states tell the user what to do next.

## Refuse-And-Rewrite Patterns

If these appear, stop and reshape:

- Same-size icon/title/description cards repeated across a page.
- Cards inside cards or a full page made of floating panels.
- Big numbers used as filler.
- Tiny eyebrow labels above every section.
- Hero-scale typography inside operational tools.
- Decorative gradients, blobs, glass, glows, or texture that do not clarify state.
- Hairline border plus large soft shadow on the same card.
- Over-rounded cards, inputs, and panels.
- Copy explaining platform capabilities instead of helping the current task.
- Raw agent, queue, prompt, task JSON, crawler, or dispatch details on user-facing surfaces.

## Accessibility And Responsive Baseline

Apply these checks when changing UI:

- Use native `button`, `a`, `input`, `select`, and `textarea` before ARIA.
- Icon-only controls need `aria-label`.
- Inputs need visible labels or programmatic labels.
- Errors link to fields with `aria-describedby`; invalid fields use `aria-invalid`.
- Focus states must be visible.
- Keyboard users must reach and operate all controls.
- Do not rely on color alone for status.
- Charts need readable legends, labels beyond color, keyboard-reachable tooltips where feasible, and a table or textual fallback for key data.
- Respect `prefers-reduced-motion`.
- Touch targets should be at least 44px when possible.
- Mobile around 390px should avoid page-level horizontal scroll and text clipping.
- Flex/grid children containing text or tables should use `min-width: 0` where needed.

## References

Use references only when needed:

- For a detailed UI review checklist, read `references/ui-review-checklist.md`.
- For accessibility details, read `references/accessibility-baseline.md`.
- For stricter shape/distill/critique guidance, read `references/product-quality-gate.md`.

## Final Output

For reviews, lead with findings and recommended changes.

For implementation, include:

- What changed.
- Why it improves the user decision or workflow.
- Verification performed.
- Remaining visual, responsive, or accessibility risks.
