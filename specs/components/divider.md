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
- `--dls-color-border-on-filled` (light)

## Props / API

- `orientation` — `horizontal | vertical`
- `variant` — `default | light`. `light` is for filled surfaces.

## States

- static (display only)

## Code Example

```tsx
<Divider />
<Divider orientation="vertical" />
<Divider variant="light" />
```

## Placement

- Horizontal dividers fill the width of their parent. Vertical dividers stretch to the height of their row, so the parent must be a flex row.
- Between rows or sections, place dividers only between the items, none above the first or below the last. Use the same gap above and below the line.
- On a filled surface, use `variant="light"`. The default line does not show there.
- Inside a menu or dropdown, use `<ListItem type="divider" />` instead.
- For examples with real content, see the `UseCases` story. The Figma playground has the same content.

## Cross-References

- [resizable.md](resizable.md)
