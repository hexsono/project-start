# UI/UX Product Polish Example: Product Analytics Dashboard

## User Prompt

```text
Use $ui-ux-product-polish to critique a product analytics dashboard for product managers and suggest focused improvements.
```

## Expected Behavior

Codex should critique the dashboard as a product decision surface, not as a decorative page. It should identify the PM persona, the first-ten-second job, persona and journey implications, accessibility and responsive risks, and the smallest set of changes that make the dashboard more useful.

Without a screenshot, route, or code, the critique should stay pattern-based and ask for the actual surface before making layout-specific claims.

## Persona And Journey

Persona:
A product manager responsible for weekly activation and retention decisions. They need to know what changed, why it changed, which segment is affected, and what follow-up action is justified by evidence.

Journey:

| Stage | User Question | UI Responsibility | Output |
| --- | --- | --- | --- |
| Land | What needs my attention? | Surface the most material movement and confidence. | Priority summary |
| Diagnose | Why did it move? | Connect movement to segment, cohort, funnel, or release evidence. | Driver list |
| Decide | What should I do next? | Offer one primary action and scoped secondary actions. | Action plan |
| Verify | Can I trust this? | Show source, freshness, calculation basis, and caveats. | Evidence trail |

## Primary Job

Help a product manager detect the most important product metric movement, understand the likely driver, and decide the next action.

First 10 seconds:
The PM should see the top movement, impacted segment or cohort, comparison window, confidence/freshness, and recommended next action.

## Findings

1. **High: the dashboard is likely trying to show too many equal-weight metrics.**
   User impact: the PM sees a metric inventory instead of a decision path.
   Recommended change: replace the top row of generic KPI cards with one alert or insight module tied to scope, time range, and owner.
   Verification: ask whether a PM can name the top issue and next action in 10 seconds.

2. **High: the PM workflow is not explicit enough.**
   User impact: detection, diagnosis, decision, and follow-up may compete on the same screen.
   Recommended change: group metrics by workflow: detect change, diagnose segment/cohort, choose action, share follow-up.
   Verification: trace one activation or retention drop from summary to driver to action.

3. **Medium: evidence may be hidden behind chart decoration.**
   User impact: recommendations are hard to trust or challenge.
   Recommended change: show source, date range, denominator, calculation basis, and confidence/review status for each recommendation.
   Verification: confirm every claim has a visible or one-click evidence path.

4. **Medium: chart accessibility needs explicit handling.**
   User impact: users relying on keyboard, labels, or non-color cues may miss the main signal.
   Recommended change: use labels beyond color, readable legends, descriptive titles, keyboard-reachable tooltips where feasible, and table/text fallback for key data.
   Verification: inspect keyboard flow, legend readability, and whether the key insight is available outside the chart.

5. **Medium: responsive behavior must preserve the insight/action path.**
   User impact: mobile or narrow-window users may see charts before the priority action.
   Recommended change: at around 390px, show priority insight, scope, and action before secondary charts; avoid page-level horizontal scroll.
   Verification: check narrow and desktop widths, long segment names, and table overflow.

## Before / After Shape

Before:
Metric cards, charts, tables, and actions are likely presented as equal dashboard sections.

After:

1. Priority insight with scope, movement, confidence, and action.
2. Driver section grouped by segment, cohort, or funnel step.
3. Evidence table for the selected insight.
4. Secondary metrics behind tabs, filters, or expandable rows.

## Done Criteria

- A PM can identify the top issue and next action within 10 seconds.
- Every recommendation has enough evidence to trust or challenge it.
- The screen works at desktop and narrow mobile widths without clipped text.
- Empty, loading, stale data, permission-limited, and error states tell the user what to do next.
