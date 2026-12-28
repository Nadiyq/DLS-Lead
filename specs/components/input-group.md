---
name: InputGroup
category: component
status: active
source_of_truth:
  - apps/storybook/src/stories/input-group/InputGroup.tsx
  - apps/storybook/src/stories/input-group/input-group.css
  - tokens/tokens.json
---

# InputGroup

## Metadata

- Category: input
- Locations: `start | end | both`
- Sizes: `m | s`

## Overview

Use `InputGroup` for an input with attached action buttons (apply, copy, send, a unit, increment/decrement). The buttons and the input share one border. Called `input-group` in Figma, earlier `ButtonInputGroup`.

## Anatomy

- Label (optional)
- Box with one border: start button (optional), divider, field (icon, input, clear button or icon), divider, end button (optional)
- Hint or error message (optional)

## Tokens Used

- `--dls-color-component-input-*`
- `--dls-color-intent-danger-*` for the error state
- `--dls-radius-component-input`
- `--dls-spacing-*`

## Props / API

- `label`, `hint`, `error`: same as every other field
- `buttonLabel`: string or `[startLabel, endLabel]`
- `buttonIcon`, `buttonIconEnd`: icon before or after the label, one or `[start, end]`
- `buttonIconOnly`: shows the icons alone, `buttonLabel` stays as the accessible name
- `location`: button placement
- `size`
- `iconStart`, `iconEnd`: icon or short sign (`$`, `px`) inside the field
- `clearable`, `onClear`
- `onStartClick`, `onEndClick`
- `startDisabled`, `endDisabled`
- standard input HTML attributes

The group fills the width of its container. Set the width on the container.

## States

- normal, filled
- focus: ring around the whole group when the input has focus, inset ring on a focused button
- error: the border, dividers and field turn red, the buttons stay usable
- disabled (fully or per button)

## Code Example

```tsx
<InputGroup label="Promo code" buttonLabel="Apply" location="end" placeholder="Enter code" />
<InputGroup buttonLabel={['Remove a seat', 'Add a seat']} buttonIcon={[<MinusIcon />, <PlusIcon />]} buttonIconOnly location="both" aria-label="Seats" />
```

## Cross-References

- [text-field.md](text-field.md)
- [button.md](button.md)
