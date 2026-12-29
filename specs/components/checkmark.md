---
name: Checkmark
category: component
status: active
source_of_truth:
  - apps/storybook/src/stories/checkmark/Checkmark.tsx
  - apps/storybook/src/stories/checkmark/checkmark.css
  - tokens/tokens.json
---

# Checkmark

## Metadata

- Category: icon / indicator
- Sizes: `m | s | xs`

## Overview

Use `Checkmark` for a standalone success/completion indicator — a circled check icon. Sizes map to 32px, 24px, and 16px.

## Anatomy

- Root circle container
- SVG check icon (stroke width varies by size)

## Tokens Used

- `--dls-radius-component-checkmark`
- `--dls-color-intent-neutral-base` (circle)
- `--dls-color-intent-neutral-on-base` (check)

## Props / API

- `size` — `m | s | xs` (default: `m`)
- `label` — says what is done, for a checkmark without text next to it. Gives the root `role="img"` and an accessible name. Leave it out when the text is there, or it is read twice.

## States

- static (display only)

## Choosing a size

- `xs` in lists. When the text wraps, align the checkmark with the first line.
- `s` when each item has a title and a line of detail.
- `m` for one result that stands alone.

Put text next to it that says what is done. Where there is no room for text, for example in a table cell, set `label`. The icon is always a check, in Figma too.

Examples: story `UseCases`, the same as the Figma playground.

## Code Example

```tsx
<Checkmark size="m" />

{/* No text next to it */}
<Checkmark size="xs" label="Included" />
```

## Cross-References

- [icon-shape.md](icon-shape.md)
