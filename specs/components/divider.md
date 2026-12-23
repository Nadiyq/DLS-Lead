---
name: Divider
category: component
status: active
source_of_truth:
  - apps/storybook/src/stories/divider/Divider.tsx
  - apps/storybook/src/stories/divider/divider.css
  - tokens/tokens.json
---

# Divider

## Metadata

- Category: layout / visual divider
- Orientations: `horizontal | vertical`
- Variants: `default | light`

## Overview

Use `Divider` for visual dividers between content sections, list items, or toolbar groups.

## Anatomy

- Root (role="separator")

## Tokens Used

- `--dls-color-border-base` (default)
- `--dls-color-scrim-light-medium` (light)

## Props / API

- `orientation` — `horizontal | vertical`
- `variant` — `default | light`. `light` is for filled surfaces.

## States

- static (display only)

## Code Example

```tsx
<Divider orientation="horizontal" />
```

## Cross-References

- [resizable.md](resizable.md)
