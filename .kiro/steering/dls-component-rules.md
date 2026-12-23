---
inclusion: always
---
# DLS Component & Layout Rules

## Component Usage

1. **Always check the library first.** Before writing any UI element, check `apps/storybook/src/stories/` and Storybook. This includes dropdowns, selects, lists, avatars, chips, badges, tags, tooltips, modals, toasts, skeletons, progress bars, status indicators.
2. **Never build from scratch if a DLS component exists.** No custom `<span>` wrappers, hand-rolled dropdowns, or inline-styled elements that duplicate existing components. Use the component's props and variant API.
3. **If you can't find a component, stop and ask.** Say: "I need [X]. I don't see it in the DLS -- should I create a new component, or is there an equivalent?"
4. **Don't re-implement interaction patterns.** Hover, focus, disabled, loading, error states already exist in DLS components. Compose; never clone behavior.

## Accessibility & Semantics

- Use semantic HTML: `button` for actions, `a href` for navigation, landmarks for page regions, ordered heading levels, lists for lists, tables for tabular data, and labels/fieldsets/legends for forms.
- Every interactive element must have an accessible name. Icon-only buttons need `aria-label` on the button and `aria-hidden="true"` on the icon.
- Dynamic state uses native state first, then `aria-expanded`, `aria-selected`, `aria-checked`, `aria-current`, `aria-disabled`, `aria-describedby`, or `aria-live="polite"` as needed.
- All interaction must work by keyboard. Overlays close with Escape. Modals trap focus and restore focus on close.
- Tests query with `getByRole` and accessible name, not `getByTestId`, for user-facing interactive UI.

## Layout & Alignment

- **Consistent padding:** Always use DLS spacing tokens. No magic numbers.
- **Table rows must all be equal height.** Truncate with ellipsis + tooltip if overflow.
- **No ghost space in forms.** Conditionally hidden = `display: none`, never `visibility: hidden`.
- **Column widths must not reflow.** Set explicit `min-width`/`max-width` on table columns.
- **Rows and tables align left, numbers align right.** Badges, including counters, align left on one shared edge, never at the end of each row. Headers match their cells. Recipe: `specs/patterns/data-table.md`, Alignment.
- **Control alignment:** Checkboxes, radios, toggles align with first line of adjacent label text. Use `align-items: flex-start` when labels can wrap.

## Gestalt Principles

- **Proximity:** Related elements closer than unrelated. Label + input tighter than separate fields.
- **Similarity:** Same component type must look identical. No per-instance styling without token reason.
- **Figure/ground:** Interactive elements must contrast with container (WCAG AA minimum).
- **Continuity:** Clear visual columns and rows. Align baselines.
- **Closure:** Group related content inside containers (card, section, panel).

## When to Stop and Ask

- Before creating any new component not found in the library
- Before adding any one-off style that isn't a DLS token
- Before choosing between similar components (Chip vs Badge vs Tag)
