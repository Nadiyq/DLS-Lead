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

## States

- static (display only)

## Choosing a size

- `xs` in lists. When the text wraps, align the checkmark with the first line.
- `s` when each item has a title and a line of detail.
- `m` for one result that stands alone.

The checkmark is decorative, so always put text next to it that says what is done.

Examples: story `UseCases`, the same as the Figma playground.

## Code Example

```tsx
<Checkmark size="m" />
```

## Cross-References

- [icon-shape.md](icon-shape.md)
