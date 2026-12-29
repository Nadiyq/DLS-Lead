---
name: SlotField
category: component
status: active
source_of_truth:
  - apps/storybook/src/stories/slot-field/SlotField.tsx
  - apps/storybook/src/stories/slot-field/slot-field.css
  - tokens/tokens.json
---

# SlotField

## Metadata

- Category: form input

## Overview

Use `SlotField` for text inputs with flexible leading/trailing slots — icons, buttons, labels, or custom elements on either side.

## Anatomy

- Root
- Label (optional)
- Field: iconStart + slotLeft + input + clear button + iconEnd + slotRight
- Hint / error row (optional)

`iconStart` and `iconEnd` are off by default. Use them only when they have a meaning: at the start an icon for the kind of value (mail, card, address), at the end for example a check for a value that was just saved. The field is as wide as its content: see [composition.md, Field Width](../patterns/composition.md#recipe-field-width).

## Tokens Used

- `--dls-color-component-input-*`
- `--dls-radius-component-input`
- `--dls-state-focus-ring-color`
- `--dls-color-intent-danger-*`

## Props / API

- `label`, `hint`, `error`
- `iconStart`, `iconEnd`
- `slotLeft`, `slotRight`
- `clearable`, `onClear`
- `disabled`
- standard input HTML attributes

## States

- empty
- filled
- error
- disabled
- clearable (clear button visible when value)

## Code Example

```tsx
<SlotField label="URL" iconStart={<LinkIcon />} slotLeft={<span>https://</span>} placeholder="example.com" clearable />
```

## Cross-References

- [text-field.md](text-field.md)
