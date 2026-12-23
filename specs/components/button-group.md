---
name: ButtonGroup
category: component
status: active
source_of_truth:
  - apps/storybook/src/stories/button-group/ButtonGroup.tsx
  - apps/storybook/src/stories/button-group/button-group.css
  - tokens/tokens.json
---

# ButtonGroup

## Metadata

- Category: action
- Variants: `filled | outline | soft | ghost`
- Orientations: `horizontal | vertical`
- Sizes: `m | s`

## Overview

Use `ButtonGroup` for a set of related actions presented as a segmented control. All buttons share the same variant and size.

Do not use it for unrelated actions or mixed variants; use standalone Buttons for that.

## Anatomy

- Root container
- Button children (adjacent, no gaps)
- Border and dividers, drawn on top of the buttons: a group is as tall as its buttons, 32px (`m`) or 24px (`s`)

## Tokens Used

- `--dls-radius-component-button`
- `--dls-color-intent-*`
- `--dls-spacing-*`

## Props / API

- `variant`
- `orientation`
- `size`
- `children` — Button elements
- `aria-label` and other `div` attributes

## States

- default
- hover / focus on individual buttons; the focus ring is not clipped by the group
- supports icon-only buttons

## Code Example

```tsx
<ButtonGroup variant="outline" size="m" aria-label="View">
  <Button aria-pressed="true">List</Button>
  <Button variant="ghost" aria-pressed="false">Board</Button>
  <Button variant="ghost" aria-pressed="false">Calendar</Button>
</ButtonGroup>
```

- `variant` and `size` are not passed down. Give the buttons the same `size` as the group.
- In `outline`, `soft` and `ghost` groups the buttons are `variant="ghost"`. In a `filled` group they are `variant="filled"`.
- To mark the option that is on in an `outline` group, make that button `filled` and set `aria-pressed`.

## Cross-References

- [button.md](button.md)
