# Accessibility Baseline

## Native Semantics

- Use native controls before ARIA.
- Use `button` for actions and `a` for navigation.
- Icon-only controls need `aria-label`.
- Avoid clickable `div`/`span` unless keyboard support is complete.

## Forms

- Every input/select/textarea has a visible label or programmatic label.
- Helper and error text is connected with `aria-describedby`.
- Invalid controls use `aria-invalid`.
- Error messages say what happened and what to do next.

## Keyboard And Focus

- All interactive controls are reachable by keyboard.
- Focus states are visible and not clipped.
- Dialogs and drawers move focus in, trap it while open, and return it when closed.
- Tab order follows visual order.

## Color And Status

- Do not communicate status through color alone.
- Pair semantic colors with labels, icons, or text.
- Text/background contrast should be readable for normal and muted text.
- Avoid using one accent color for every status.

## Charts And Data Views

- Do not rely on color alone for series, thresholds, or status.
- Legends and labels should be readable and close enough to interpret.
- Chart titles should state the metric, scope, and time window when space allows.
- Tooltips should not be the only place where essential data is available.
- Provide a table, textual summary, or accessible fallback for key chart data when feasible.
- Use visible units, denominators, and comparison windows for percentages, rates, and indexed values.
- Make filters and segment controls keyboard reachable.

## Motion And Touch

- Respect `prefers-reduced-motion`.
- Avoid motion required to understand state.
- Touch targets should be at least 44px when possible.
- Controls should not shift layout on hover/focus.
