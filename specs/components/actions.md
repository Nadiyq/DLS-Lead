---
name: Actions
category: component
status: active
source_of_truth:
  - apps/storybook/src/stories/actions/Actions.tsx
  - apps/storybook/src/stories/actions/actions.css
  - tokens/tokens.json
---

# Actions

## Metadata

- Category: action
- Orientations: `horizontal | vertical`
- Sizes: `m | s`
- Align: `left | center | right | stretch`

## Overview

Use `Actions` for the one or two separate buttons that finish a task: a primary action and an optional secondary one. It fits forms, dialogs, alerts and empty states.

Do not use it for joined buttons that work as one control, such as a view switcher or text formatting. Use [ButtonGroup](button-group.md) for that.

## Anatomy

- Root container, as wide as its parent
- Secondary action (optional), outline
- Primary action, filled

## Tokens Used

- `--dls-spacing-3` (gap, `m`)
- `--dls-spacing-2` (gap, `s`)

## Props / API

- `primaryAction` — a `Button`, required
- `secondaryAction` — a `Button`; leave it out for a single action
- `orientation` — default `horizontal`
- `size` — default `m`
- `align` — default `left`
- `div` attributes

## States

None of its own. Each button handles its own states.

## Code Example

```tsx
<Actions
  primaryAction={<Button type="submit">Save changes</Button>}
  secondaryAction={<Button onClick={onCancel}>Cancel</Button>}
/>
```

- Do not set `variant` or `size` on the buttons. The primary one is `filled`, the secondary one is `outline`, and both follow the `size` of `Actions`.
- Set `intent` on the button that needs it, for example `danger` on a delete button.
- The primary action is last: on the right in horizontal, at the bottom in vertical. The tab order is the same as the visual order.
- Use `align="right"` in dialogs, and `orientation="vertical" align="stretch"` on narrow screens.

## Cross-References

- [button.md](button.md)
- [button-group.md](button-group.md)
