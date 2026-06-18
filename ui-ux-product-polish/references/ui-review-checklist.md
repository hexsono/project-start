# UI Review Checklist

## Information Architecture

- Is the main user job visible above secondary information?
- Is there one obvious primary next action?
- Are implementation details hidden from users who should not see them?
- Does navigation match how the user thinks about the work?

## Layout And Hierarchy

- Headings match the scale of their container.
- Sections are full-width bands or unframed layouts; cards are for repeated items, modals, and framed tools.
- Avoid card-inside-card patterns unless the nested surface is a true interactive tool.
- Spacing, borders, and radius are consistent with the existing codebase.
- Dense operational pages remain scannable.

## Data And Trust Surfaces

- Recommendations show evidence, source, owner, date, confidence, or review status where relevant.
- Risk/reminder cards include a recommended action.
- Detail pages separate facts from interpretation.
- Wide tables use explicit scroll wrappers.
- Numeric data is aligned and readable.

## Responsive

- Check around 390px mobile and 1280px desktop when feasible.
- No page-level horizontal scroll.
- Parent and grid/flex children use `min-width: 0` where text/table overflow is possible.
- Mobile content order puts the core task before secondary panels.
- Top navigation does not consume the whole first viewport.
- Long text wraps without overlapping controls.

## Interaction States

- Buttons, tabs, filters, and cards have clear active/hover/disabled/loading/error states.
- Forms show validation near the field.
- Empty states explain what to do next.
- Destructive or irreversible actions are visually distinct and confirmed where needed.

## Visual Tone

- Professional, clean, trustworthy, and product-grade.
- Avoid decorative blobs, loud gradients, generic dashboards, or AI-themed futurism.
- Visual assets should clarify product state or data, not decorate randomly.
